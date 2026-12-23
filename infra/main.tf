# portfolio: I already have a Dockerfile app running with Docker on one Hetzner Cloud server.
locals {
  database_env = {}
}

locals {
  # Every environment variable your app receives.
  app_env = merge(
    var.environment_variables,
    var.secret_environment_variables,
    local.database_env,
    { PORT = tostring(var.container_port) },
  )
}

# The key that ./scripts/deploy.sh and GitHub Actions use to reach the server.
resource "tls_private_key" "deploy" {
  algorithm = "ED25519"
}

resource "hcloud_ssh_key" "deploy" {
  name       = "${var.app_name}-deploy"
  public_key = trimspace(tls_private_key.deploy.public_key_openssh)
}

resource "hcloud_firewall" "app" {
  name = var.app_name

  dynamic "rule" {
    for_each = {
      "22/tcp"  = "SSH (only with the deploy key)"
      "80/tcp"  = "HTTP"
      "443/tcp" = "HTTPS"
      "443/udp" = "HTTPS (HTTP/3)"
    }
    content {
      description = rule.value
      direction   = "in"
      protocol    = split("/", rule.key)[1]
      port        = split("/", rule.key)[0]
      source_ips  = ["0.0.0.0/0", "::/0"]
    }
  }
}

resource "hcloud_server" "app" {
  name         = var.app_name
  server_type  = var.server_type
  image        = "ubuntu-24.04"
  location     = var.region
  ssh_keys     = [hcloud_ssh_key.deploy.id]
  firewall_ids = [hcloud_firewall.app.id]
  user_data    = file("${path.module}/cloud-init.yaml")

  # Set to true for daily backups of the whole server (adds 20% to its price).
  backups = false

  # Keeps the disk size when you change server_type, so you can go back to a smaller server later.
  keep_disk = true

  labels = {
    app        = var.app_name
    created-by = "magops"
  }

  lifecycle {
    # These only matter on the first start. Without this, a change would replace the server and its data.
    ignore_changes = [image, ssh_keys, user_data]
  }
}
