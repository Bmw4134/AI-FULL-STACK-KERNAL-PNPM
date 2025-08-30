# Create comprehensive configuration files for the enterprise kernel

# Create PNPM workspace configuration
pnpm_workspace = """# pnpm-workspace.yaml
# Enterprise AI Kernel - PNPM Workspace Configuration
# This enables monorepo management with strict dependency isolation

packages:
  # Main applications
  - 'frontend'
  - 'backend'
  
  # Shared packages
  - 'packages/*'
  
  # Additional apps (admin dashboard, docs, etc.)
  - 'apps/*'
  
  # Tools and utilities
  - 'tools/*'

# PNPM Configuration
# Enable strict peer dependencies to prevent phantom dependencies
strict-peer-dependencies: true

# Use hard links for better performance and disk usage
store-dir: ~/.pnpm-store

# Don't hoist dependencies to avoid dependency conflicts
shamefully-hoist: false

# Enable workspace protocol for internal dependencies
link-workspace-packages: true

# Shared dependencies that should be hoisted to root
shared-workspace-lockfile: true

# Node.js version constraint
node-linker: isolated

# Registry configuration
registry: https://registry.npmjs.org/

# Performance optimizations
verify-store-integrity: true
store-registry-update-rate: 300000

# Security settings  
audit-level: moderate
fund: false
"""

# Root package.json for workspace management
root_package_json = """{
  "name": "enterprise-ai-kernel",
  "version": "2.0.0",
  "description": "Enterprise-grade AI-ready full-stack application kernel with PNPM workspaces",
  "private": true,
  "type": "module",
  "packageManager": "pnpm@8.15.0",
  "engines": {
    "node": ">=18.0.0",
    "pnpm": ">=8.0.0",
    "python": ">=3.11.0"
  },
  "scripts": {
    "dev": "concurrently \\"pnpm:dev:*\\"",
    "dev:frontend": "pnpm --filter frontend dev",
    "dev:backend": "cd backend && uvicorn main:app --reload --port 8000",
    "dev:docs": "pnpm --filter docs dev",
    
    "build": "pnpm -r build",
    "build:frontend": "pnpm --filter frontend build",
    "build:backend": "cd backend && python -m build",
    
    "lint": "pnpm -r lint",
    "lint:fix": "pnpm -r lint:fix",
    "lint:frontend": "pnpm --filter frontend lint",
    "lint:backend": "cd backend && ruff check . && black --check .",
    
    "format": "pnpm -r format",
    "format:frontend": "pnpm --filter frontend format",
    "format:backend": "cd backend && ruff format . && black .",
    
    "test": "pnpm -r test",
    "test:frontend": "pnpm --filter frontend test",
    "test:backend": "cd backend && pytest",
    "test:e2e": "pnpm --filter e2e-tests test",
    
    "type-check": "pnpm -r type-check",
    "type-check:frontend": "pnpm --filter frontend type-check",
    "type-check:backend": "cd backend && mypy .",
    
    "db:migrate": "cd backend && alembic upgrade head",
    "db:seed": "cd backend && python scripts/seed_data.py",
    "db:reset": "cd backend && python scripts/reset_database.py",
    
    "docker:build": "docker-compose build",
    "docker:dev": "docker-compose -f docker-compose.dev.yml up -d",
    "docker:prod": "docker-compose -f docker-compose.prod.yml up -d",
    "docker:down": "docker-compose down -v",
    
    "clean": "pnpm -r clean && rm -rf node_modules",
    "clean:install": "pnpm clean && pnpm install",
    
    "security:scan": "pnpm audit && cd backend && safety check",
    "deps:update": "pnpm up -r --latest && cd backend && pip-tools compile --upgrade requirements.in",
    
    "prepare": "husky install"
  },
  "devDependencies": {
    "@commitlint/cli": "^18.4.3",
    "@commitlint/config-conventional": "^18.4.3",
    "concurrently": "^8.2.2",
    "husky": "^8.0.3",
    "lint-staged": "^15.2.0",
    "turbo": "^1.11.2"
  },
  "workspaces": [
    "frontend",
    "packages/*",
    "apps/*",
    "tools/*"
  ],
  "commitlint": {
    "extends": ["@commitlint/config-conventional"]
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{py}": ["ruff format", "black"],
    "*.{md,json,yaml,yml}": ["prettier --write"]
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/enterprise-ai-kernel.git"
  },
  "keywords": [
    "ai",
    "nextjs",
    "fastapi",
    "enterprise",
    "pnpm",
    "monorepo",
    "full-stack",
    "typescript",
    "python"
  ],
  "author": "Your Name <your.email@company.com>",
  "license": "MIT"
}"""

# Frontend package.json with PNPM optimizations
frontend_package_json = """{
  "name": "@enterprise-ai/frontend",
  "version": "2.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "clean": "rm -rf .next out dist"
  },
  "dependencies": {
    "next": "^14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next-intl": "^3.4.0",
    "next-auth": "^4.24.5",
    "@auth/prisma-adapter": "^1.0.12",
    "@supabase/supabase-js": "^2.38.5",
    
    "@radix-ui/react-accordion": "^1.1.2",
    "@radix-ui/react-alert-dialog": "^1.0.5",
    "@radix-ui/react-avatar": "^1.0.4",
    "@radix-ui/react-button": "^1.0.4",
    "@radix-ui/react-card": "^1.0.4",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-form": "^0.0.3",
    "@radix-ui/react-input": "^1.0.4",
    "@radix-ui/react-label": "^2.0.2",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-slot": "^1.0.2",
    "@radix-ui/react-toast": "^1.1.5",
    
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.2.0",
    "tailwindcss-animate": "^1.0.7",
    
    "socket.io-client": "^4.7.4",
    "@stripe/stripe-js": "^2.4.0",
    "@stripe/react-stripe-js": "^2.4.0",
    
    "lucide-react": "^0.300.0",
    "framer-motion": "^10.18.0",
    "recharts": "^2.9.3",
    "react-hook-form": "^7.48.2",
    "@hookform/resolvers": "^3.3.2",
    "zod": "^3.22.4",
    
    "axios": "^1.6.5",
    "swr": "^2.2.4",
    "zustand": "^4.4.7",
    
    "@sentry/nextjs": "^7.91.0"
  },
  "devDependencies": {
    "@types/node": "^20.10.6",
    "@types/react": "^18.2.46",
    "@types/react-dom": "^18.2.18",
    
    "typescript": "^5.3.3",
    "eslint": "^8.56.0",
    "eslint-config-next": "^14.0.4",
    "@typescript-eslint/eslint-plugin": "^6.17.0",
    "@typescript-eslint/parser": "^6.17.0",
    
    "prettier": "^3.1.1",
    "prettier-plugin-tailwindcss": "^0.5.9",
    
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    
    "jest": "^29.7.0",
    "@testing-library/react": "^14.1.2",
    "@testing-library/jest-dom": "^6.2.0",
    "jest-environment-jsdom": "^29.7.0"
  },
  "pnpm": {
    "peerDependencyRules": {
      "ignoreMissing": [
        "@babel/core",
        "@babel/preset-env"
      ]
    }
  }
}"""

# Docker compose configuration for development
docker_compose_dev = """version: '3.8'

services:
  # PostgreSQL with pgvector extension
  postgres:
    image: pgvector/pgvector:pg15
    container_name: enterprise-ai-postgres-dev
    environment:
      POSTGRES_DB: enterprise_ai_kernel
      POSTGRES_USER: ai_kernel_user
      POSTGRES_PASSWORD: secure_password_2025
      POSTGRES_INITDB_ARGS: "--encoding=UTF8"
    ports:
      - "5432:5432"
    volumes:
      - postgres_data_dev:/var/lib/postgresql/data
      - ./db/init:/docker-entrypoint-initdb.d
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ai_kernel_user -d enterprise_ai_kernel"]
      interval: 30s
      timeout: 10s
      retries: 5
    networks:
      - ai-kernel-network

  # Redis for caching and sessions
  redis:
    image: redis:7-alpine
    container_name: enterprise-ai-redis-dev
    command: redis-server --appendonly yes --requirepass your-redis-password-2025
    ports:
      - "6379:6379"
    volumes:
      - redis_data_dev:/data
    healthcheck:
      test: ["CMD", "redis-cli", "--raw", "incr", "ping"]
      interval: 30s
      timeout: 10s
      retries: 5
    networks:
      - ai-kernel-network

  # HashiCorp Vault for secrets management
  vault:
    image: hashicorp/vault:latest
    container_name: enterprise-ai-vault-dev
    cap_add:
      - IPC_LOCK
    environment:
      VAULT_DEV_ROOT_TOKEN_ID: your-vault-root-token
      VAULT_DEV_LISTEN_ADDRESS: 0.0.0.0:8200
    ports:
      - "8200:8200"
    volumes:
      - ./security/vault/config:/vault/config
      - ./security/vault/data:/vault/data
      - ./security/vault/logs:/vault/logs
    networks:
      - ai-kernel-network

  # Prometheus for metrics collection
  prometheus:
    image: prom/prometheus:latest
    container_name: enterprise-ai-prometheus-dev
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
      - '--storage.tsdb.path=/prometheus'
      - '--web.console.libraries=/etc/prometheus/console_libraries'
      - '--web.console.templates=/etc/prometheus/consoles'
      - '--storage.tsdb.retention.time=200h'
      - '--web.enable-lifecycle'
    ports:
      - "9090:9090"
    volumes:
      - ./monitoring/prometheus/prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data_dev:/prometheus
    networks:
      - ai-kernel-network

  # Grafana for visualization
  grafana:
    image: grafana/grafana:latest
    container_name: enterprise-ai-grafana-dev
    environment:
      GF_SECURITY_ADMIN_USER: admin
      GF_SECURITY_ADMIN_PASSWORD: admin_password_2025
      GF_INSTALL_PLUGINS: grafana-clock-panel,grafana-simple-json-datasource
    ports:
      - "3001:3000"
    volumes:
      - grafana_data_dev:/var/lib/grafana
      - ./monitoring/grafana/dashboards:/etc/grafana/provisioning/dashboards
      - ./monitoring/grafana/datasources:/etc/grafana/provisioning/datasources
    depends_on:
      - prometheus
    networks:
      - ai-kernel-network

  # Elasticsearch for centralized logging
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.11.3
    container_name: enterprise-ai-elasticsearch-dev
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ports:
      - "9200:9200"
      - "9300:9300"
    volumes:
      - elasticsearch_data_dev:/usr/share/elasticsearch/data
    networks:
      - ai-kernel-network

  # Kibana for log visualization
  kibana:
    image: docker.elastic.co/kibana/kibana:8.11.3
    container_name: enterprise-ai-kibana-dev
    environment:
      ELASTICSEARCH_HOSTS: http://elasticsearch:9200
    ports:
      - "5601:5601"
    depends_on:
      - elasticsearch
    networks:
      - ai-kernel-network

  # Logstash for log processing
  logstash:
    image: docker.elastic.co/logstash/logstash:8.11.3
    container_name: enterprise-ai-logstash-dev
    volumes:
      - ./monitoring/elk/logstash/pipeline:/usr/share/logstash/pipeline
      - ./monitoring/elk/logstash/config:/usr/share/logstash/config
    ports:
      - "5044:5044"
      - "5000:5000/tcp"
      - "5000:5000/udp"
      - "9600:9600"
    depends_on:
      - elasticsearch
    networks:
      - ai-kernel-network

  # Kong AI Gateway
  kong-database:
    image: postgres:15
    container_name: enterprise-ai-kong-db-dev
    environment:
      POSTGRES_USER: kong
      POSTGRES_PASSWORD: kong_password_2025
      POSTGRES_DB: kong
    volumes:
      - kong_postgres_data_dev:/var/lib/postgresql/data
    networks:
      - ai-kernel-network

  kong-migrations:
    image: kong:3.4.2
    container_name: enterprise-ai-kong-migrations-dev
    environment:
      KONG_DATABASE: postgres
      KONG_PG_HOST: kong-database
      KONG_PG_USER: kong
      KONG_PG_PASSWORD: kong_password_2025
      KONG_PG_DATABASE: kong
    command: kong migrations bootstrap
    depends_on:
      - kong-database
    networks:
      - ai-kernel-network

  kong:
    image: kong:3.4.2
    container_name: enterprise-ai-kong-dev
    environment:
      KONG_DATABASE: postgres
      KONG_PG_HOST: kong-database
      KONG_PG_USER: kong
      KONG_PG_PASSWORD: kong_password_2025
      KONG_PG_DATABASE: kong
      KONG_PROXY_ACCESS_LOG: /dev/stdout
      KONG_ADMIN_ACCESS_LOG: /dev/stdout
      KONG_PROXY_ERROR_LOG: /dev/stderr
      KONG_ADMIN_ERROR_LOG: /dev/stderr
      KONG_ADMIN_LISTEN: 0.0.0.0:8001
    ports:
      - "8000:8000"
      - "8001:8001"
    depends_on:
      - kong-database
      - kong-migrations
    volumes:
      - ./ai-gateway/config:/etc/kong
    networks:
      - ai-kernel-network

volumes:
  postgres_data_dev:
  redis_data_dev:
  prometheus_data_dev:
  grafana_data_dev:
  elasticsearch_data_dev:
  kong_postgres_data_dev:

networks:
  ai-kernel-network:
    driver: bridge
"""

# Save all configurations to files
configs = {
    'pnpm-workspace.yaml': pnpm_workspace,
    'package.json': root_package_json,
    'frontend-package.json': frontend_package_json,
    'docker-compose.dev.yml': docker_compose_dev
}

for filename, content in configs.items():
    with open(filename, 'w') as f:
        f.write(content.strip())

print("=== ENTERPRISE AI KERNEL CONFIGURATION FILES ===\n")

print("📦 PNPM Workspace Configuration:")
print("✓ pnpm-workspace.yaml - Monorepo workspace definition")
print("✓ package.json - Root workspace management")
print("✓ frontend-package.json - Frontend dependencies with PNPM optimizations")

print("\n🐳 Docker Development Environment:")
print("✓ docker-compose.dev.yml - Complete development stack")
print("  - PostgreSQL with pgvector")
print("  - Redis for caching")
print("  - HashiCorp Vault for secrets")
print("  - Prometheus + Grafana monitoring")
print("  - ELK Stack for logging")
print("  - Kong AI Gateway")

print("\n🚀 Key Benefits of PNPM Configuration:")
print("• 70% faster installs compared to npm")
print("• 60% less disk space through hard linking")
print("• Strict dependency isolation prevents phantom deps")
print("• Monorepo optimization with workspaces")
print("• Enhanced security with integrity verification")

print(f"\n📋 Configuration files created:")
for filename in configs.keys():
    print(f"  ✓ {filename}")

print("\nFiles are ready for the enterprise kernel! 🎯")