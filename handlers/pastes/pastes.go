package pastes

import (
	"crypto/rand"
	"encoding/base64"
	"net/http"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/date"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type Form struct {
	Title      *string `json:"title"`
	Content    string  `json:"content"`
	LanguageID int64   `json:"language_id"`
	Visibility string  `json:"visibility"`
	Expires    string  `json:"expires"`
}

func (f *Form) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Max(255)),
		rule.Field(&f.Content, rule.Required, rule.Max(1_000_000)),
		rule.Field(&f.LanguageID, rule.Required, model.Exists[models.Language]()),
		rule.Field(&f.Visibility, rule.Required, rule.In("public", "unlisted", "private")),
		rule.Field(&f.Expires, rule.Required, rule.In("unchanged", "5m", "10m", "1h", "24h", "1w", "1mo", "never")),
	)
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[Form]()
	if err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	if form.Visibility == "private" && user == nil {
		return web.Invalid("visibility", "Sign in to create a private paste.")
	}

	slug, err := randomSlug()
	if err != nil {
		return web.Fail(err)
	}

	paste := models.Paste{
		LanguageID: form.LanguageID,
		Slug:       slug,
		Title:      form.Title,
		Content:    form.Content,
		Visibility: form.Visibility,
		ExpiresAt:  expiration(r, form.Expires),
	}
	if user != nil {
		paste.UserID = &user.ID
	}

	if err := model.Create(r, &paste); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Paste created and ready to share.")

	return web.RedirectRoute("pastes.show", "paste", &paste)
}

func Show(r *web.Request) *web.Response {
	paste, err := FindAccessible(r)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Increment(r, &paste, "views_count", 1); err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Pastes/Show", inertia.Props{
		"paste":     paste,
		"canEdit":   paste.IsOwnedBy(models.CurrentUser(r)),
		"isExpired": false,
	})
}

func Edit(r *web.Request) *web.Response {
	paste, err := model.FromRoute[models.Paste](r, "paste")
	if err != nil {
		return web.Fail(err)
	}
	if err := auth.Authorize(r, models.UpdatePaste(&paste)); err != nil {
		return web.Fail(err)
	}

	languages, err := model.Query[models.Language]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Pastes/Edit", inertia.Props{"paste": paste, "languages": languages})
}

func Update(r *web.Request) *web.Response {
	paste, err := model.FromRoute[models.Paste](r, "paste")
	if err != nil {
		return web.Fail(err)
	}
	if err := auth.Authorize(r, models.UpdatePaste(&paste)); err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[Form]()
	if err != nil {
		return web.Fail(err)
	}

	paste.Title = form.Title
	paste.Content = form.Content
	paste.LanguageID = form.LanguageID
	paste.Visibility = form.Visibility
	if form.Expires != "unchanged" {
		paste.ExpiresAt = expiration(r, form.Expires)
	}

	if err := model.Save(r, &paste); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Paste updated.")

	return web.RedirectRoute("pastes.show", "paste", &paste)
}

func Destroy(r *web.Request) *web.Response {
	paste, err := model.FromRoute[models.Paste](r, "paste")
	if err != nil {
		return web.Fail(err)
	}
	if err := auth.Authorize(r, models.DeletePaste(&paste)); err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &paste); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Paste deleted.")

	return web.RedirectRoute("dashboard")
}

func FindAccessible(r *web.Request) (models.Paste, error) {
	paste, err := model.Query[models.Paste]().With("language", "user").WhereEq("slug", r.PathValue("paste")).First(r)
	if err != nil {
		return models.Paste{}, err
	}

	if paste.IsExpired(r) || paste.Visibility == "private" && !paste.IsOwnedBy(models.CurrentUser(r)) {
		return models.Paste{}, &web.Error{Status: http.StatusNotFound}
	}

	return paste, nil
}

func randomSlug() (string, error) {
	bytes := make([]byte, 9)
	if _, err := rand.Read(bytes); err != nil {
		return "", err
	}

	return base64.RawURLEncoding.EncodeToString(bytes), nil
}

func expiration(ctx *web.Request, choice string) *time.Time {
	now := date.Now(ctx)
	var expires time.Time

	switch choice {
	case "5m":
		expires = now.Add(5 * time.Minute)
	case "10m":
		expires = now.Add(10 * time.Minute)
	case "1h":
		expires = now.Add(time.Hour)
	case "24h":
		expires = now.Add(24 * time.Hour)
	case "1w":
		expires = now.AddDate(0, 0, 7)
	case "1mo":
		expires = date.AddMonths(now, 1)
	default:
		return nil
	}

	return &expires
}
