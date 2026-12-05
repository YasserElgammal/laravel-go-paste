package commands

import (
	"context"

	"go.laravel.com/date"
	"go.laravel.com/model"
	"go.laravel.com/schedule"

	"app/models"
)

func Schedule(ctx context.Context, s *schedule.Schedule) {
	s.Call("prune-expired-pastes", PruneExpiredPastes).Hourly().WithoutOverlapping()
}

func PruneExpiredPastes(ctx context.Context) error {
	_, err := model.Query[models.Paste]().
		WhereNotNull("expires_at").
		Where("expires_at", "<=", date.Now(ctx)).
		Delete(ctx)

	return err
}
