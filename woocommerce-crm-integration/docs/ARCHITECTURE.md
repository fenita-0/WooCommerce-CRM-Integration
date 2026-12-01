```text
+----------------------+
| CRM Browser Dashboard|
+----------+-----------+
           | HTTP JSON
           v
+----------------------+
| Node.js / Express API|
+-----+-----------+----+
      |           |
      v           v
+-----------+  +---------------------+
| SQLite CRM|  | WooCommerce Adapter |
| Customers |  | REST API v3         |
| Orders    |  +----------+----------+
| Drafts    |             |
+-----------+             v
                 +-------------------+
                 | WooCommerce Store |
                 +-------------------+
```