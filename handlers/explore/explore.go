package explore

import (
	"go.laravel.com/date"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Index(r *web.Request) *web.Response {
	pastes, err := model.Query[models.Paste]().
		With("language", "user").
		WhereEq("visibility", "public").
		WhereRaw("(expires_at is null or expires_at > ?)", date.Now(r)).
		Latest("created_at").
		Latest("id").
		Paginate(r, r.Page(20))
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Explore", inertia.Props{"pastes": pastes})
}
