create table orders (
  id bigint primary key,
  customer_id bigint not null,
  status text not null, -- paid, pending, cancelled
  amount numeric(12,2) not null,
  order_date date not null,
  channel text not null default 'web', -- web, shop, import
  created_at timestamptz not null default now()
);
