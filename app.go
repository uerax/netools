package main

import (
	"context"
	"fmt"
	"sync"
)

// App struct
type App struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

// GetNetworkStatus returns the current network status for domestic and foreign connections
func (a *App) GetNetworkStatus() NetworkStatus {
	var status NetworkStatus
	var wg sync.WaitGroup
	wg.Add(2)

	// Domestic Check
	go func() {
		defer wg.Done()
		status.Domestic = checkDomestic()
	}()

	// Foreign Check
	go func() {
		defer wg.Done()
		status.Foreign = checkForeign()
	}()

	wg.Wait()
	return status
}
