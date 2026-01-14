// Important: Make sure your prisma.config.ts includes:
// seed: "node prisma/seed.js"
// This ensures Prisma can run this seed file with `npx prisma db seed`
// prisma/seed.js
// This script seeds your database with initial data using Prisma Client (ESM).

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Seed Users
  await prisma.user.createMany({
    data: [
      {
        username: 'alice',
        email: 'alice@example.com',
        password: 'password123',
      },
      {
        username: 'bob',
        email: 'bob@example.com',
        password: 'password456',
      },
    ],
    skipDuplicates: true,
  });

  // Get user IDs for relations
  const alice = await prisma.user.findUnique({ where: { username: 'alice' } });
  const bob = await prisma.user.findUnique({ where: { username: 'bob' } });

  // Seed PublishedImages
  const image1 = await prisma.publishedImage.create({
    data: {
      imageUrl: 'https://example.com/image1.jpg',
      prompt: 'A beautiful sunrise',
      userId: alice?.id,
    },
  });
  const image2 = await prisma.publishedImage.create({
    data: {
      imageUrl: 'https://example.com/image2.jpg',
      prompt: 'A mountain landscape',
      userId: bob?.id,
    },
  });

  // Seed PublishedVideos
  const video1 = await prisma.publishedVideo.create({
    data: {
      videoUrl: 'https://example.com/video1.mp4',
      caption: 'First video',
      userId: alice?.id,
    },
  });
  const video2 = await prisma.publishedVideo.create({
    data: {
      videoUrl: 'https://example.com/video2.mp4',
      caption: 'Second video',
      userId: bob?.id,
    },
  });

  // Seed Comments
  await prisma.comment.createMany({
    data: [
      {
        content: 'Nice image!',
        userId: alice?.id,
        imageId: image2.id,
      },
      {
        content: 'Great video!',
        userId: bob?.id,
        videoId: video1.id,
      },
    ],
    skipDuplicates: true,
  });

  // Seed Hearts
  await prisma.heart.createMany({
    data: [
      {
        userId: alice?.id,
        imageId: image2.id,
      },
      {
        userId: bob?.id,
        videoId: video1.id,
      },
    ],
    skipDuplicates: true,
  });
}


// For Prisma seed integration
if (require.main === module) {
  main()
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}

module.exports = main;
