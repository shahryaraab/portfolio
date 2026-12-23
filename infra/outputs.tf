output "app_url" {
  description = "Your app's public web address."
  value       = var.domain != "" ? "https://${var.domain}" : "http://${hcloud_server.app.ipv4_address}"
}

output "server_ip" {
  description = "Point your domain (an A record) at this address."
  value       = hcloud_server.app.ipv4_address
}

output "server_id" {
  value = hcloud_server.app.id
}

output "ssh_private_key" {
  description = "The deploy key. scripts/deploy.sh saves it as infra/deploy_key (git-ignored)."
  value       = tls_private_key.deploy.private_key_openssh
  sensitive   = true
}

output "app_settings" {
  description = "Environment variables of the app container."
  value       = join("", [for key, value in local.app_env : "${key}=${value}\n"])
  sensitive   = true
}

output "site_settings" {
  description = "The addresses the web server answers on. The server's own address works before your domain points to it."
  value       = "SITE_ADDRESS=${var.domain != "" ? "${var.domain}, http://${hcloud_server.app.ipv4_address}" : ":80"}\n"
}
