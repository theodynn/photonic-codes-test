import { MigrationInterface, QueryRunner } from "typeorm";

export class Migrations1768572880001 implements MigrationInterface {
    name = 'Migrations1768572880001'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`poll\` (\`id\` uuid NOT NULL, \`title\` varchar(255) NOT NULL, \`optionA\` varchar(255) NOT NULL, \`optionB\` varchar(255) NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`poll\``);
    }

}
