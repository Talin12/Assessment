// Package router wires up the Gin engine, middleware, and routes.
package router

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/namanrobot/task-management/backend/internal/config"
	"github.com/namanrobot/task-management/backend/internal/handlers"
)

// New builds the Gin engine with middleware and all API routes registered.
func New(cfg *config.Config, db *pgxpool.Pool) *gin.Engine {
	if cfg.AppEnv == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	r := gin.New()
	r.Use(gin.Logger(), gin.Recovery())

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	health := handlers.NewHealthHandler(db)

	v1 := r.Group("/api/v1")
	{
		v1.GET("/health", health.Check)
	}

	return r
}
