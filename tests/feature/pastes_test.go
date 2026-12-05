package feature_test

import (
	"net/url"
	"strconv"
	"testing"
	"time"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/factory"
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsCanCreatePublicPastes(t *testing.T) {
	client := tests.New(t)
	language := firstLanguage(t, client)

	client.Post("/pastes", url.Values{
		"title":       {"Hello Go"},
		"content":     {"package main"},
		"language_id": {formatID(language.ID)},
		"visibility":  {"public"},
		"expires":     {"never"},
	}).AssertRedirectContains("/p/")

	client.AssertDatabaseHas("pastes", db.Values{
		"title":       "Hello Go",
		"content":     "package main",
		"language_id": language.ID,
		"user_id":     nil,
	})
}

func TestGuestsCannotCreatePrivatePastes(t *testing.T) {
	client := tests.New(t)
	language := firstLanguage(t, client)

	client.From("/").Post("/pastes", url.Values{
		"content":     {"secret"},
		"language_id": {formatID(language.ID)},
		"visibility":  {"private"},
		"expires":     {"never"},
	}).AssertRedirectBackWithErrors("visibility")

	client.AssertDatabaseEmpty("pastes")
}

func TestPrivatePastesAreVisibleOnlyToTheirOwner(t *testing.T) {
	client := tests.New(t)
	owner := client.Create(factories.User)
	stranger := client.Create(factories.User)
	paste := client.Create(factories.Paste.For("user", owner).State(func(_ *factory.Faker, paste *models.Paste) {
		paste.Visibility = "private"
	}))

	client.Get("/p/" + paste.Slug).AssertNotFound()
	client.ActingAs(&stranger).Get("/p/" + paste.Slug).AssertNotFound()
	client.ActingAs(&owner).Get("/p/" + paste.Slug).AssertOK().AssertInertia("Pastes/Show")
}

func TestExpiredPastesAreImmediatelyInaccessible(t *testing.T) {
	client := tests.New(t)
	expires := date.Now(client.Context()).Add(time.Hour)
	paste := client.Create(factories.Paste.State(func(_ *factory.Faker, paste *models.Paste) {
		paste.ExpiresAt = &expires
	}))

	client.Get("/p/" + paste.Slug).AssertOK()
	client.Travel(2 * time.Hour)
	client.Get("/p/" + paste.Slug).AssertNotFound()
}

func firstLanguage(t *testing.T, client *laraveltest.Client) models.Language {
	t.Helper()
	language, err := model.Query[models.Language]().OrderBy("id").First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	return language
}

func formatID(id int64) string { return strconv.FormatInt(id, 10) }
