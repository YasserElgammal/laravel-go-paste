package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/dashboard"
	"app/handlers/explore"
	"app/handlers/home"
	"app/handlers/pastefiles"
	"app/handlers/pastes"
	"app/handlers/rawpastes"
	"app/handlers/registrations"
	"app/handlers/sessions"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", home.Show).Name("home")
	route.Get("/explore", explore.Index).Name("explore")
	route.Post("/pastes", pastes.Store).Name("pastes.store")
	route.Get("/p/{paste}", pastes.Show).Name("pastes.show")
	route.Get("/p/{paste}/raw", rawpastes.Show).Name("pastes.raw")
	route.Get("/p/{paste}/download", pastefiles.Show).Name("pastes.download")

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/login", sessions.Create).Name("login")
		route.Post("/login", sessions.Store).Name("sessions.store")
		route.Get("/register", registrations.Create).Name("register")
		route.Post("/register", registrations.Store).Name("registrations.store")
	})

	route.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Get("/dashboard", dashboard.Show).Name("dashboard")
		route.Get("/p/{paste}/edit", pastes.Edit).Name("pastes.edit")
		route.Put("/p/{paste}", pastes.Update).Name("pastes.update")
		route.Delete("/p/{paste}", pastes.Destroy).Name("pastes.destroy")
		route.Post("/logout", sessions.Destroy).Name("logout")
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
