# Diagrama entidad-relación

```mermaid
erDiagram
    persona ||--o{ prestamo : "tiene"
    herramienta ||--o{ prestamo : "aparece en"

    persona {
        bigint id PK
        text nombre "obligatorio"
        text rol "operario o encargado"
        timestamptz created_at
    }
    herramienta {
        bigint id PK
        text codigo UK "obligatorio"
        text nombre "obligatorio"
        text estado "disponible, prestada o en_reparacion"
        timestamptz created_at
    }
    prestamo {
        bigint id PK
        bigint herramienta_id FK
        bigint persona_id FK
        timestamptz fecha_retiro
        date devolucion_prevista "obligatorio"
        timestamptz devuelto_en
        text estado "activo, devuelto o anulado"
        timestamptz created_at
    }
```
