package main

import (
 "fmt"
 "os"
 "os/exec"
 "path/filepath"
 "runtime"
 _ "embed"
)

//go:embed BearingWorkbench.html
var html []byte

// A stable HTML file in the user's configuration directory permits browser-local
// persistence between sessions, without starting a server or requiring admin access.
func run() error {
 base, err := os.UserConfigDir()
 if err != nil { return err }
 dir := filepath.Join(base, "BearingWorkbench")
 if err := os.MkdirAll(dir, 0700); err != nil { return err }
 path := filepath.Join(dir, "BearingWorkbench.html")
 if err := os.WriteFile(path, html, 0600); err != nil { return err }
 var cmd *exec.Cmd
 switch runtime.GOOS {
 case "windows":
  cmd = exec.Command("rundll32.exe", "url.dll,FileProtocolHandler", path)
 case "darwin":
  cmd = exec.Command("open", path)
 default:
  cmd = exec.Command("xdg-open", path)
 }
 return cmd.Start()
}
func main() {
 if err:=run(); err!=nil { fmt.Fprintln(os.Stderr,"Could not open Bearing Workbench:",err); os.Exit(1) }
}
