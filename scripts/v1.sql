
CREATE SEQUENCE product_category_master_id_seq;

CREATE TABLE public.product_category_master
(
    id integer NOT NULL DEFAULT nextval('product_master_id_seq'::regclass),
    name character varying(100) COLLATE pg_catalog."default" NOT NULL,
    short_name character varying(100),
    created_at date,
    updated_at date,
    CONSTRAINT product_category_master_pkey PRIMARY KEY (id)
)

TABLESPACE pg_default;

ALTER TABLE public.product_category_master
    OWNER to postgres;

----- product_master -----
CREATE SEQUENCE product_master_id_seq;

-- Table: public.product_master

-- DROP TABLE public.product_master;

CREATE TABLE public.product_master
(
    id integer NOT NULL DEFAULT nextval('product_master_id_seq'::regclass),
    name character varying(100) COLLATE pg_catalog."default" NOT NULL,
    code integer,
    price numeric,
    product_category_master_id integer,
    packing_type character varying(100) COLLATE pg_catalog."default",
    created_at date,
    updated_at date,
    image character varying(100) COLLATE pg_catalog."default",
    CONSTRAINT product_master_pkey PRIMARY KEY (id),
    CONSTRAINT product_master_product_category_master_id_fkey FOREIGN KEY (product_category_master_id)
        REFERENCES public.product_category_master (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE
        NOT VALID
)

TABLESPACE pg_default;

ALTER TABLE public.product_master
    OWNER to postgres;

--- estimate ---  

CREATE SEQUENCE estimate_id_seq;

CREATE TABLE public.estimate
(
    id integer NOT NULL DEFAULT nextval('estimate_id_seq'::regclass),
    name character varying(100) COLLATE pg_catalog."default" NOT NULL,
    email character varying(100),
    phone character varying(100),
    alternate_phone character varying(100),
    address character varying(100),
    landmark character varying(100),
    pincode character varying(100),
    total_price numeric,
    created_at date,
    updated_at date,
    CONSTRAINT estimate_pkey PRIMARY KEY (id)
)

TABLESPACE pg_default;

ALTER TABLE public.estimate
    OWNER to postgres;

--- estimate items ---    

CREATE TABLE public.estimate_items
(
    id integer NOT NULL DEFAULT nextval('estimate_items_id_seq'::regclass),
    estimate_id integer,
    product_master_id integer,
    quantity integer,
    created_at date,
    updated_at date,
    price numeric,
    CONSTRAINT estimate_items_pkey PRIMARY KEY (id),
    CONSTRAINT estimate_items_estimate_id_fkey FOREIGN KEY (estimate_id)
        REFERENCES public.estimate (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE
        NOT VALID,
    CONSTRAINT estimate_items_product_master_id_fkey FOREIGN KEY (product_master_id)
        REFERENCES public.product_master (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE
        NOT VALID
)

TABLESPACE pg_default;

ALTER TABLE public.estimate_items
    OWNER to postgres;



-----



CREATE SEQUENCE enquiry_id_seq;

CREATE TABLE public.enquiry
(
    id integer NOT NULL DEFAULT nextval('enquiry_id_seq'::regclass),
    name character varying(100) ,
    phone character varying(100),
    created_at date,
    updated_at date,
	CONSTRAINT enquiry_pkey PRIMARY KEY (id)
)

TABLESPACE pg_default;

ALTER TABLE public.enquiry
    OWNER to postgres;


CREATE SEQUENCE system_user_id_seq;

CREATE TABLE public.system_user
(
    id integer NOT NULL DEFAULT nextval('system_user_id_seq'::regclass),
    name character varying(100),
    email character varying(100),
	username character varying(100),
	password character varying(100),
    created_at date,
    updated_at date,
	CONSTRAINT system_user_pkey PRIMARY KEY (id)
)

TABLESPACE pg_default;

ALTER TABLE public.system_user
    OWNER to postgres;


-------------------------------------------------------------
                2023
-------------------------------------------------------------


ALTER TABLE IF EXISTS public.estimate
    ADD COLUMN package_type text;

ALTER TABLE IF EXISTS public.estimate
    ADD COLUMN delivery_date text;

ALTER TABLE IF EXISTS public.estimate
    ADD COLUMN pickup text;

ALTER TABLE IF EXISTS public.estimate
    ADD COLUMN transport_phone text;