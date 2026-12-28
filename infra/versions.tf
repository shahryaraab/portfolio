terraform {
  required_version = ">= 1.6"

  required_providers {
    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.60"
    }
    tls = {
      source  = "hashicorp/tls"
      version = "~> 4.0"
    }
  }

  # GitHub keeps the state, encrypted, in this repository (see scripts/state.sh).
}

# Reads your API token from the HCLOUD_TOKEN environment variable (a secret in GitHub).
provider "hcloud" {}
