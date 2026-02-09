import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.movie.createMany({
        data: [
            {
                title: 'The Lion King',
                description:
                    'Set in the African savanna, the story follows Simba, a young lion prince who must face betrayal, loss, and self-doubt after the death of his father. Guided by friends and memories, he learns the true meaning of responsibility, courage, and what it means to take his place in the circle of life.',
                duration: 88,
                genre: 'Animation',
                rating: 8.5,
                available: false,
            },
            {
                title: 'Beauty and the Beast',
                description:
                    'A bright and independent young woman becomes the prisoner of a cursed prince trapped in the form of a beast. As she discovers the kindness hidden beneath his rough exterior, both must learn to look beyond appearances to find love, redemption, and humanity.',
                duration: 84,
                genre: 'Fantasy',
                rating: 8.0,
                available: false,
            },
            {
                title: 'Aladdin',
                description:
                    'Living on the streets of Agrabah, a kind-hearted young man discovers a magical lamp containing a powerful Genie. With new opportunities and dangerous enemies, Aladdin must stay true to himself while fighting for love, freedom, and his own identity.',
                duration: 90,
                genre: 'Adventure',
                rating: 8.0,
                available: true,
            },
            {
                title: 'Frozen',
                description:
                    'When a hidden power brings eternal winter to a kingdom, two royal sisters are torn apart by fear and misunderstanding. Through a dangerous journey, they learn that love, sacrifice, and acceptance are stronger than fear and isolation.',
                duration: 102,
                genre: 'Animation',
                rating: 7.4,
                available: false,
            },
            {
                title: 'Moana',
                description:
                    'Chosen by the ocean itself, a fearless young girl sets sail across dangerous waters to save her island from destruction. Along the way, she discovers her true calling, reconnects with her ancestors, and learns what it means to be a leader.',
                duration: 107,
                genre: 'Adventure',
                rating: 7.6,
                available: true,
            },
            {
                title: 'Mulan',
                description:
                    'To protect her aging father from war, a brave young woman disguises herself as a man and joins the army. Facing impossible odds, she proves that honor, intelligence, and determination can change destiny and redefine tradition.',
                duration: 88,
                genre: 'Action',
                rating: 7.6,
                available: false,
            },
            {
                title: 'Toy Story',
                description:
                    'In a world where toys secretly come to life, a group of playthings must deal with jealousy, friendship, and change when a new favorite toy threatens their place. Together, they learn the value of loyalty and growing up.',
                duration: 81,
                genre: 'Animation',
                rating: 8.3,
                available: true,
            },
            {
                title: 'Finding Nemo',
                description:
                    'After his son is captured by humans, an overprotective clownfish crosses the vast and dangerous ocean. Along the way, he faces his fears, meets unforgettable allies, and learns to trust both himself and his son.',
                duration: 100,
                genre: 'Animation',
                rating: 8.1,
                available: false,
            },
            {
                title: 'Cinderella',
                description:
                    'Forced into servitude by her stepfamily, a kind and hopeful young woman dreams of a better life. With a little magic and a lot of courage, she discovers that kindness and belief can change her destiny forever.',
                duration: 74,
                genre: 'Fantasy',
                rating: 7.3,
                available: true,
            },
            {
                title: 'Up',
                description:
                    'A widowed old man fulfills a lifelong dream by attaching thousands of balloons to his house and flying to South America. Joined by an unexpected young companion, he embarks on a heartfelt adventure about loss, friendship, and new beginnings.',
                duration: 96,
                genre: 'Adventure',
                rating: 8.2,
                available: false,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
