import { Poll } from '../../app/entities/poll.entity';
import { AppDataSource } from '../data-source';

async function runSeeders() {
  try {
    await AppDataSource.initialize();
    console.log('Data Source initialized');

    console.log('No entities to seed yet. Add your seeders below.');

    // Example: Uncomment when you have entities
    const pollsRepository = AppDataSource.getRepository(Poll);
    const count = await pollsRepository.count();

    if (count === 0) {
      const polls = pollsRepository.create([
        {
          title: 'What is the weather like today?',
          optionA: 'Good',
          optionB: 'Rainy:c',
        },
      ]);

      await pollsRepository.save(polls);
      console.log('✓ Users seeded successfully');
    } else {
      console.log('✓ Users already exist, skipping');
    }

    console.log('All seeders completed');
    await AppDataSource.destroy();
  } catch (error) {
    console.error('Error running seeders:', error);
    process.exit(1);
  }
}

runSeeders();
