package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/date"
)

type Paste struct {
	ID         int64      `json:"id"`
	UserID     *int64     `json:"user_id"`
	LanguageID int64      `json:"language_id"`
	Slug       string     `json:"slug"`
	Title      *string    `json:"title"`
	Content    string     `json:"content"`
	Visibility string     `json:"visibility"`
	ViewsCount int64      `json:"views_count" db:",default"`
	ExpiresAt  *time.Time `json:"expires_at"`
	CreatedAt  time.Time  `json:"created_at"`
	UpdatedAt  time.Time  `json:"updated_at"`

	User     *User     `json:"user,omitzero" model:"belongs_to"`
	Language *Language `json:"language,omitzero" model:"belongs_to"`
}

func (Paste) RouteKeyName() string { return "slug" }

func (paste Paste) IsExpired(ctx context.Context) bool {
	return paste.ExpiresAt != nil && !paste.ExpiresAt.After(date.Now(ctx))
}

func (paste Paste) IsOwnedBy(user *User) bool {
	return user != nil && paste.UserID != nil && *paste.UserID == user.ID
}

func UpdatePaste(paste *Paste) auth.Ability[User] {
	return func(_ context.Context, user *User) error {
		return auth.Allow(paste.IsOwnedBy(user))
	}
}

func DeletePaste(paste *Paste) auth.Ability[User] {
	return UpdatePaste(paste)
}
