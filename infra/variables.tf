variable "app_name" {
  description = "Short name used for all resources."
  type        = string
  default     = "portfolio"
}

variable "region" {
  description = "Hetzner location: nbg1, fsn1 or hel1. Changing it later creates a new, empty server."
  type        = string
  default     = "nbg1"
}

variable "server_type" {
  description = "Server size. If it is sold out, try cpx22, cpx32 or another region."
  type        = string
  default     = "cx23"
}

variable "domain" {
  description = "Your own domain, for free and automatic HTTPS. Empty = plain HTTP at the server's address."
  type        = string
  default     = ""

  validation {
    condition     = can(regex("^([a-z0-9-]+\\.)*[a-z0-9-]*$", var.domain))
    error_message = "Enter only the domain in lowercase, like shop.example.com (no https:// and no slashes)."
  }
}

variable "container_port" {
  description = "Port your app listens on inside the container."
  type        = number
  default     = 3000
}

variable "environment_variables" {
  description = "Plain (non-secret) environment variables for the app."
  type        = map(string)
  default     = {}
}

variable "secret_environment_variables" {
  description = "Secret environment variables for the app (they come from GitHub secrets)."
  type        = map(string)
  default     = {}
  sensitive   = true
}
