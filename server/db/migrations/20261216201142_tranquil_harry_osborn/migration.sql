CREATE TABLE `subject` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text NOT NULL,
	`icon` text NOT NULL,
	`description` text,
	`link` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `topic` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text NOT NULL,
	`icon` text NOT NULL,
	`description` text,
	`link` text NOT NULL,
	`topic_group_id` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT `fk_topic_topic_group_id_topicGroup_id_fk` FOREIGN KEY (`topic_group_id`) REFERENCES `topicGroup`(`id`)
);
--> statement-breakpoint
CREATE TABLE `topicGroup` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text NOT NULL,
	`description` text,
	`subject_id` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT `fk_topicGroup_subject_id_subject_id_fk` FOREIGN KEY (`subject_id`) REFERENCES `subject`(`id`)
);
