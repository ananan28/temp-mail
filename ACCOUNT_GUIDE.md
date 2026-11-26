# 账号和长期保存

点击「账号登录 · 长期保存」，输入 3–32 位用户名及至少 10 位登录密码。
点击「注册并保存游客邮箱」会将当前浏览器身份升级为账号，保留原有邮箱 ID 和邮件归属。请先注册，再退出或清理浏览器。
换设备后用相同用户名和密码登录，可从「我的历史邮箱」切换地址。登录密码与随机密码工具独立。

账号邮箱的 expires_at 为 PostgreSQL infinity，现有到期清理任务不会删除它们。游客仍为 24 小时。邮件分页读取，超过 100 封可点「加载更早邮件」。
账号采用 Supabase Auth 密码散列和会话，不在业务表存放明文密码。注册时，后端仅能升级已经验证的当前匿名身份；用户名使用保留的 .invalid 命名空间，不会发送验证邮件或占用其他人的真实邮箱。
当前未提供忘记密码恢复；登录后可修改密码。域名与服务必须持续有效，不能保证无成本永久运行。已清理的旧邮件不能恢复。

# 域名

历史域名从仓库记录恢复；domain-registry.json 记录密钥名称（不是密钥值）与本次 MX 检查结果。mail-domains 在后端检查密钥是否存在，返回可选状态。没有 MX 的后缀在下拉框中禁用。DNS 快照变化后需重新核验并更新注册表和数据库目录。配置检查不等于逐域 SMTP 实收验证；Forward Email 别名必须继续将邮件送往对应 domain 参数的 forwardemail-inbound Webhook。

# 部署

SQL 依次执行 supabase/sql/account-retention.sql 和 enable-all-configured-domains.sql（首次部署；后续应使用正式迁移管理）。部署 create-inbox、forwardemail-inbound、mail-account、mail-domains；均自行校验身份或签名，mail-domains 为公开只读状态目录。密钥只保存在 Supabase Secrets。GitHub Pages 从 main 根目录发布。

# 验证

node --check app.js
node tests/account-webhook.mjs

发布前另做真实 Supabase 注册、再次登录、历史邮箱和邮件跨用户隔离测试。
