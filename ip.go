package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"regexp"
	"strings"
	"time"
)

type IPInfo struct {
	IP          string `json:"ip"`
	Location    string `json:"location"`
	Status      string `json:"status"` // "success", "error", "pending"
	IsConnected bool   `json:"isConnected"`
	Latency     string `json:"latency"`
}

type NetworkStatus struct {
	Domestic IPInfo `json:"domestic"`
	Foreign  IPInfo `json:"foreign"`
}

func checkDomestic() IPInfo {
	start := time.Now()
	client := http.Client{Timeout: 3 * time.Second}
	resp, err := client.Get("https://myip.ipip.net")
	if err != nil {
		return IPInfo{Status: "error", Location: "Request Failed"}
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return IPInfo{Status: "error", Location: "Read Failed"}
	}
	// Response format: "IP：1.2.3.4  来自：中国 北京 北京  联通"
	text := string(body)
	ip := ""
	loc := ""

	reIP := regexp.MustCompile(`IP：([\d\.\*]+)`)
	ipMatch := reIP.FindStringSubmatch(text)
	if len(ipMatch) > 1 {
		ip = ipMatch[1]
	}

	reLoc := regexp.MustCompile(`来自于：(.+)`)
	locMatch := reLoc.FindStringSubmatch(text)
	loc = ""
	if len(locMatch) > 1 {
		loc = strings.NewReplacer("\r", "", "\n", "").Replace(strings.TrimSpace(locMatch[1]))
	}

	return IPInfo{
		IP:          ip,
		Location:    loc,
		Status:      "success",
		IsConnected: true,
		Latency:     fmt.Sprintf("%dms", time.Since(start).Milliseconds()),
	}
}

func checkForeign() IPInfo {
	start := time.Now()
	client := http.Client{Timeout: 5 * time.Second} 
	// Try ipinfo.io
	resp, err := client.Get("https://ipinfo.io/json")
	if err != nil {
		// Fallback to ifconfig.co
		resp, err = client.Get("https://ifconfig.co/json")
		if err != nil {
			// Fallback to api.ip.sb/geoip
			resp, err = client.Get("https://api.ip.sb/geoip")
			if err != nil {
				return IPInfo{Status: "error", Location: "Connection Failed"}
			}
		}
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return IPInfo{Status: "error", Location: "Read Failed"}
	}

	var result map[string]interface{}
	if err := json.Unmarshal(body, &result); err != nil {
		return IPInfo{Status: "error", Location: "Parse Failed"}
	}

	ip, _ := result["ip"].(string)
	if ip == "" {
		if val, ok := result["ip_addr"].(string); ok {
			ip = val
		}
	}

	country, _ := result["country"].(string)
	city, _ := result["city"].(string)
	
	loc := country
	if city != "" {
		loc = fmt.Sprintf("%s %s", country, city)
	}

	return IPInfo{
		IP:          ip,
		Location:    loc,
		Status:      "success",
		IsConnected: true,
		Latency:     fmt.Sprintf("%dms", time.Since(start).Milliseconds()),
	}
}
