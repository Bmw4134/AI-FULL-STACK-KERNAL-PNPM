# =======================================================================
# ENTERPRISE AI-READY KERNEL - ENVIRONMENT CONFIGURATION
# Copy this file to .env and fill in your actual values
# =======================================================================

# =======================================================================
# CORE APPLICATION SETTINGS  
# =======================================================================
NODE_ENV=development
PYTHON_ENV=development
APP_NAME="Enterprise AI Kernel"
APP_VERSION=2.0.0
LOG_LEVEL=INFO
DEBUG=false

# =======================================================================
# DATABASE CONFIGURATION
# =======================================================================

# Primary Database (PostgreSQL with pgvector)
DATABASE_URL=postgresql://ai_kernel_user:secure_password_2025@localhost:5432/enterprise_ai_kernel
DIRECT_DATABASE_URL=postgresql://ai_kernel_user:secure_password_2025@localhost:5432/enterprise_ai_kernel
DATABASE_POOL_SIZE=20
DATABASE_MAX_OVERFLOW=30
DATABASE_POOL_RECYCLE=3600

# Vector Database Configuration  
VECTOR_DIMENSION=1536
VECTOR_INDEX_TYPE=ivfflat
VECTOR_LISTS=100

# Redis Configuration (Caching & Sessions)
REDIS_URL=redis://localhost:6379/0
REDIS_PASSWORD=your-redis-password-2025
REDIS_MAX_CONNECTIONS=50
REDIS_TIMEOUT=30

# =======================================================================
# AUTHENTICATION & SECURITY
# =======================================================================

# NextAuth.js Configuration
NEXTAUTH_SECRET=your-super-secret-key-minimum-32-chars-2025
NEXTAUTH_URL=http://localhost:3000
JWT_SECRET=your-jwt-secret-key-minimum-32-chars-2025
JWT_EXPIRATION=24h
SESSION_TIMEOUT=86400

# Supabase Configuration (Alternative to NextAuth)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_JWT_SECRET=your-supabase-jwt-secret

# OAuth Providers
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
GITHUB_CLIENT_ID=your-github-oauth-client-id  
GITHUB_CLIENT_SECRET=your-github-oauth-client-secret
MICROSOFT_CLIENT_ID=your-microsoft-oauth-client-id
MICROSOFT_CLIENT_SECRET=your-microsoft-oauth-client-secret

# SAML Configuration (Enterprise)
SAML_ISSUER=https://your-domain.com
SAML_CALLBACK_URL=https://your-domain.com/api/auth/saml/callback
SAML_IDP_METADATA_URL=https://your-idp.com/metadata

# =======================================================================
# HASHICORP VAULT SECRETS MANAGEMENT
# =======================================================================
VAULT_URL=http://localhost:8200
VAULT_TOKEN=your-vault-root-token
VAULT_NAMESPACE=enterprise-ai-kernel
VAULT_MOUNT_PATH=secret
VAULT_POLICY=ai-kernel-policy

# Vault Authentication Methods
VAULT_ROLE_ID=your-vault-role-id
VAULT_SECRET_ID=your-vault-secret-id
VAULT_KUBERNETES_ROLE=ai-kernel-k8s-role

# Dynamic Secrets Configuration
VAULT_DATABASE_ROLE=ai-kernel-db-role
VAULT_AWS_ROLE=ai-kernel-aws-role
VAULT_GCP_ROLE=ai-kernel-gcp-role

# =======================================================================
# AI SERVICES & LLM PROVIDERS
# =======================================================================

# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-2025
OPENAI_ORG_ID=your-openai-organization-id
OPENAI_MODEL_DEFAULT=gpt-4o
OPENAI_MAX_TOKENS=4000
OPENAI_TEMPERATURE=0.7

# Anthropic Claude Configuration
ANTHROPIC_API_KEY=your-claude-api-key-2025
ANTHROPIC_MODEL_DEFAULT=claude-3-5-sonnet-20241022
ANTHROPIC_MAX_TOKENS=4000

# Google Gemini Configuration  
GOOGLE_AI_API_KEY=your-google-ai-api-key-2025
GOOGLE_PROJECT_ID=your-google-cloud-project-id
GOOGLE_MODEL_DEFAULT=gemini-1.5-pro

# Groq Configuration
GROQ_API_KEY=your-groq-api-key-2025
GROQ_MODEL_DEFAULT=llama-3.1-70b-versatile

# Perplexity Configuration
PERPLEXITY_API_KEY=your-perplexity-api-key-2025
PERPLEXITY_MODEL_DEFAULT=llama-3.1-sonar-large-128k-online

# Hugging Face Configuration
HUGGINGFACE_API_KEY=your-huggingface-api-key-2025
HUGGINGFACE_MODEL_DEFAULT=microsoft/DialoGPT-large
HUGGINGFACE_INFERENCE_ENDPOINT=your-custom-inference-endpoint

# Multi-Modal AI Services
STABILITY_AI_API_KEY=your-stability-ai-key
ELEVEN_LABS_API_KEY=your-eleven-labs-key
RUNWAY_API_KEY=your-runway-ml-key

# =======================================================================
# AI GATEWAY CONFIGURATION (KONG)
# =======================================================================
KONG_ADMIN_URL=http://localhost:8001  
KONG_PROXY_URL=http://localhost:8000
KONG_ADMIN_TOKEN=your-kong-admin-token
KONG_DATABASE=postgres
KONG_PG_HOST=localhost
KONG_PG_PORT=5432
KONG_PG_DATABASE=kong
KONG_PG_USER=kong_user
KONG_PG_PASSWORD=kong_password_2025

# AI Gateway Rate Limiting
KONG_RATE_LIMIT_MINUTE=100
KONG_RATE_LIMIT_HOUR=1000
KONG_RATE_LIMIT_DAY=10000

# TYK AI Studio (Alternative)
TYK_GATEWAY_URL=http://localhost:8080
TYK_SECRET=your-tyk-secret-2025
TYK_API_ID=your-tyk-api-id
TYK_ORG_ID=your-tyk-organization-id

# =======================================================================
# RAG SYSTEM & VECTOR DATABASE
# =======================================================================

# Dify RAG Configuration
DIFY_API_KEY=your-dify-api-key-2025
DIFY_API_URL=http://localhost:5001
DIFY_APP_TOKEN=your-dify-app-token
DIFY_DATASET_ID=your-dify-dataset-id

# Vector Database Alternatives
WEAVIATE_URL=http://localhost:8080
WEAVIATE_API_KEY=your-weaviate-api-key

QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=your-qdrant-api-key
QDRANT_COLLECTION_NAME=enterprise_documents

PINECONE_API_KEY=your-pinecone-api-key
PINECONE_ENVIRONMENT=your-pinecone-environment
PINECONE_INDEX_NAME=enterprise-ai-index

# Embedding Models
EMBEDDING_MODEL=text-embedding-3-large
EMBEDDING_DIMENSIONS=3072
EMBEDDING_BATCH_SIZE=100

# =======================================================================
# PAYMENT PROCESSING (STRIPE)
# =======================================================================
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_2025
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_2025
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret_2025

# Subscription Price IDs (Monthly)
STRIPE_STARTER_PRICE_ID=price_starter_monthly_97usd
STRIPE_PRO_PRICE_ID=price_pro_monthly_297usd  
STRIPE_ENTERPRISE_PRICE_ID=price_enterprise_monthly_997usd

# Subscription Price IDs (Annual - 20% discount)
STRIPE_STARTER_ANNUAL_PRICE_ID=price_starter_annual_776usd
STRIPE_PRO_ANNUAL_PRICE_ID=price_pro_annual_2376usd
STRIPE_ENTERPRISE_ANNUAL_PRICE_ID=price_enterprise_annual_7976usd

# Tax Configuration
STRIPE_TAX_BEHAVIOR=exclusive
STRIPE_AUTOMATIC_TAX=true

# =======================================================================
# MONITORING & OBSERVABILITY
# =======================================================================

# Prometheus Configuration
PROMETHEUS_URL=http://localhost:9090
PROMETHEUS_RETENTION=30d
PROMETHEUS_SCRAPE_INTERVAL=15s
PROMETHEUS_EVALUATION_INTERVAL=30s

# Grafana Configuration
GRAFANA_URL=http://localhost:3001
GRAFANA_ADMIN_USER=admin
GRAFANA_ADMIN_PASSWORD=admin_password_2025
GRAFANA_SECRET_KEY=your-grafana-secret-key

# Elasticsearch Configuration
ELASTICSEARCH_URL=http://localhost:9200
ELASTICSEARCH_USERNAME=elastic
ELASTICSEARCH_PASSWORD=elastic_password_2025
ELASTICSEARCH_INDEX_PREFIX=enterprise-ai-kernel

# Logstash Configuration
LOGSTASH_URL=http://localhost:5044
LOGSTASH_BEATS_PORT=5044

# Kibana Configuration  
KIBANA_URL=http://localhost:5601
KIBANA_ENCRYPTION_KEY=your-kibana-encryption-key-32-chars

# Error Tracking (Sentry)
SENTRY_DSN=your-sentry-dsn-url
SENTRY_ORG=your-sentry-organization
SENTRY_PROJECT=enterprise-ai-kernel
SENTRY_AUTH_TOKEN=your-sentry-auth-token

# Application Performance Monitoring
DATADOG_API_KEY=your-datadog-api-key
NEW_RELIC_LICENSE_KEY=your-newrelic-license-key
HONEYCOMB_API_KEY=your-honeycomb-api-key

# =======================================================================
# REAL-TIME COMMUNICATIONS
# =======================================================================

# Socket.IO Configuration
SOCKETIO_PATH=/socket.io
SOCKETIO_TRANSPORTS=websocket,polling
SOCKETIO_CORS_ORIGIN=http://localhost:3000,https://your-domain.com
SOCKETIO_PING_TIMEOUT=60000
SOCKETIO_PING_INTERVAL=25000

# WebSocket Configuration
WS_MAX_CONNECTIONS=1000
WS_CONNECTION_TIMEOUT=30000
WS_HEARTBEAT_INTERVAL=30000

# =======================================================================
# EMAIL SERVICES  
# =======================================================================

# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=true
SMTP_USER=your-email@domain.com
SMTP_PASSWORD=your-smtp-app-password
FROM_EMAIL=noreply@your-domain.com
FROM_NAME="Enterprise AI Kernel"

# SendGrid (Alternative)
SENDGRID_API_KEY=your-sendgrid-api-key
SENDGRID_FROM_EMAIL=noreply@your-domain.com

# AWS SES (Alternative)
AWS_SES_REGION=us-east-1
AWS_SES_ACCESS_KEY_ID=your-aws-access-key
AWS_SES_SECRET_ACCESS_KEY=your-aws-secret-key

# =======================================================================
# CLOUD PROVIDER CONFIGURATIONS
# =======================================================================

# AWS Configuration
AWS_ACCESS_KEY_ID=your-aws-access-key-id
AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-s3-bucket-name
AWS_CLOUDFRONT_DISTRIBUTION_ID=your-cloudfront-id

# Google Cloud Configuration
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
GCP_PROJECT_ID=your-gcp-project-id
GCP_REGION=us-central1
GCS_BUCKET_NAME=your-gcs-bucket-name

# Azure Configuration
AZURE_SUBSCRIPTION_ID=your-azure-subscription-id
AZURE_CLIENT_ID=your-azure-client-id
AZURE_CLIENT_SECRET=your-azure-client-secret
AZURE_TENANT_ID=your-azure-tenant-id
AZURE_STORAGE_ACCOUNT=your-storage-account
AZURE_STORAGE_KEY=your-storage-key

# =======================================================================
# INTERNATIONALIZATION (I18N)
# =======================================================================
DEFAULT_LOCALE=en
SUPPORTED_LOCALES=en,es,fr,de,zh
LOCALE_DETECTION=true
LOCALE_COOKIE_NAME=NEXT_LOCALE
LOCALE_DOMAIN_MAPPING=false

# Translation Services (Optional)
GOOGLE_TRANSLATE_API_KEY=your-google-translate-key
DEEPL_API_KEY=your-deepl-api-key

# =======================================================================
# MICROSERVICES & MESSAGE QUEUES
# =======================================================================

# Apache Kafka Configuration
KAFKA_BOOTSTRAP_SERVERS=localhost:9092
KAFKA_GROUP_ID=enterprise-ai-kernel-group
KAFKA_AUTO_OFFSET_RESET=earliest
KAFKA_SESSION_TIMEOUT=30000
KAFKA_HEARTBEAT_INTERVAL=3000

# RabbitMQ Configuration (Alternative)
RABBITMQ_URL=amqp://guest:guest@localhost:5672/
RABBITMQ_EXCHANGE=ai-kernel-exchange
RABBITMQ_ROUTING_KEY=ai.events

# RESTHeart (MongoDB GraphQL/REST)
RESTHEART_URL=http://localhost:8080
RESTHEART_USERNAME=admin
RESTHEART_PASSWORD=admin_password_2025

# Skeet (Serverless Framework)
SKEET_PROJECT_ID=your-skeet-project-id
SKEET_REGION=us-central1
SKEET_STAGE=development

# =======================================================================
# DEVELOPMENT TOOLS & CI/CD
# =======================================================================

# Code Quality
ESLINT_NO_DEV_ERRORS=false
PRETTIER_REQUIRE_PRAGMA=false
TYPESCRIPT_STRICT_MODE=true

# Testing Configuration
JEST_WATCH_ALL=false
PLAYWRIGHT_BROWSERS=chromium,firefox,webkit
CYPRESS_BASE_URL=http://localhost:3000

# Docker Configuration
DOCKER_REGISTRY=your-docker-registry.com
DOCKER_NAMESPACE=enterprise-ai-kernel
DOCKER_TAG=latest

# Kubernetes Configuration
K8S_NAMESPACE=enterprise-ai-kernel
K8S_CLUSTER_NAME=production-cluster
K8S_CONTEXT=production

# =======================================================================
# SECURITY SETTINGS
# =======================================================================

# CORS Configuration
CORS_ORIGINS=http://localhost:3000,https://your-domain.com
CORS_CREDENTIALS=true
CORS_METHODS=GET,POST,PUT,DELETE,OPTIONS,PATCH
CORS_HEADERS=Origin,X-Requested-With,Content-Type,Accept,Authorization

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
RATE_LIMIT_SKIP_SUCCESSFUL_REQUESTS=false

# Security Headers
SECURITY_HSTS_MAX_AGE=31536000
SECURITY_CONTENT_TYPE_NOSNIFF=true
SECURITY_FRAME_OPTIONS=DENY
SECURITY_XSS_PROTECTION=1;mode=block

# SSL/TLS Configuration
SSL_CERT_PATH=/certs/server.crt
SSL_KEY_PATH=/certs/server.key
SSL_CA_PATH=/certs/ca.crt
TLS_MIN_VERSION=1.3

# =======================================================================
# FEATURE FLAGS & TOGGLES
# =======================================================================
ENABLE_ADMIN_DASHBOARD=true
ENABLE_REAL_TIME_NOTIFICATIONS=true  
ENABLE_MULTI_MODAL_AI=true
ENABLE_RAG_SEARCH=true
ENABLE_VECTOR_SIMILARITY=true
ENABLE_PAYMENT_PROCESSING=true
ENABLE_EMAIL_NOTIFICATIONS=true
ENABLE_SMS_NOTIFICATIONS=false
ENABLE_PUSH_NOTIFICATIONS=true
ENABLE_AUDIT_LOGGING=true
ENABLE_PERFORMANCE_MONITORING=true
ENABLE_SECURITY_SCANNING=true
ENABLE_AUTO_SCALING=true
ENABLE_BACKUP_AUTOMATION=true
ENABLE_DISASTER_RECOVERY=true

# =======================================================================
# PERFORMANCE & SCALING
# =======================================================================

# Application Performance
MAX_REQUEST_SIZE=10mb
REQUEST_TIMEOUT=30000
KEEP_ALIVE_TIMEOUT=5000
BODY_PARSER_LIMIT=10mb

# Database Connection Pooling
DB_POOL_MIN=5
DB_POOL_MAX=50
DB_POOL_IDLE_TIMEOUT=30000
DB_POOL_ACQUIRE_TIMEOUT=60000

# Caching Configuration
CACHE_TTL=3600
CACHE_MAX_SIZE=1000
CACHE_STRATEGY=lru

# Load Balancing
LB_STRATEGY=round_robin
LB_HEALTH_CHECK_INTERVAL=30000
LB_MAX_RETRIES=3

# =======================================================================
# BACKUP & DISASTER RECOVERY
# =======================================================================

# Database Backup
BACKUP_SCHEDULE="0 2 * * *"
BACKUP_RETENTION_DAYS=30
BACKUP_S3_BUCKET=your-backup-s3-bucket
BACKUP_ENCRYPTION_KEY=your-backup-encryption-key

# File Storage Backup
FILE_BACKUP_ENABLED=true
FILE_BACKUP_SCHEDULE="0 3 * * *"
FILE_BACKUP_RETENTION_DAYS=90

# =======================================================================
# COMPLIANCE & AUDIT
# =======================================================================

# GDPR Compliance
GDPR_ENABLED=true
DATA_RETENTION_DAYS=2555
COOKIE_CONSENT_REQUIRED=true
PRIVACY_POLICY_URL=https://your-domain.com/privacy
TERMS_OF_SERVICE_URL=https://your-domain.com/terms

# SOC 2 Compliance  
AUDIT_LOG_RETENTION_DAYS=2555
ENCRYPTION_AT_REST_ENABLED=true
ENCRYPTION_IN_TRANSIT_ENABLED=true
ACCESS_LOG_ENABLED=true

# HIPAA Compliance (if handling health data)
HIPAA_ENABLED=false
PHI_ENCRYPTION_ENABLED=false
AUDIT_TRAIL_ENABLED=false

# =======================================================================
# CUSTOM ENVIRONMENT VARIABLES
# =======================================================================
# Add your custom environment variables here
# CUSTOM_FEATURE_FLAG=true
# CUSTOM_API_ENDPOINT=https://api.custom-service.com
# CUSTOM_SECRET_KEY=your-custom-secret

# =======================================================================
# NOTES & REMINDERS
# =======================================================================
# Remember to:
# 1. Change all default passwords and secrets
# 2. Use strong, randomly generated keys for production
# 3. Enable SSL/TLS in production environments
# 4. Configure proper firewall rules
# 5. Set up automated backups
# 6. Monitor resource usage and costs
# 7. Regularly update dependencies
# 8. Review and rotate secrets periodically
# 9. Enable audit logging for compliance
# 10. Test disaster recovery procedures