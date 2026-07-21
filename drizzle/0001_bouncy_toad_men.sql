ALTER TABLE `users` ADD `password` varchar(256) NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `created_at` timestamp DEFAULT (now());