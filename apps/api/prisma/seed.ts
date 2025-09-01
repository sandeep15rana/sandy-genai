import { PrismaClient, ConversationKind } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Users
  const me = await prisma.user.upsert({
    where: { phone: '0000' },
    update: {},
    create: { phone: '0000' },
  });
  const aarav = await prisma.user.upsert({
    where: { phone: '1111' },
    update: {},
    create: { phone: '1111' },
  });

  // Devices
  const meDevice = await prisma.device.upsert({
    where: { id: `${me.id}-device` },
    update: {},
    create: { id: `${me.id}-device`, userId: me.id, name: 'Web' },
  });
  const aaravDevice = await prisma.device.upsert({
    where: { id: `${aarav.id}-device` },
    update: {},
    create: { id: `${aarav.id}-device`, userId: aarav.id, name: 'Web' },
  });

  // Conversation
  const convo = await prisma.conversation.upsert({
    where: { id: 'aarav' },
    update: {},
    create: { id: 'aarav', kind: ConversationKind.DIRECT, title: 'Aarav' },
  });

  // Memberships
  await prisma.membership.upsert({
    where: { conversationId_userId: { conversationId: convo.id, userId: me.id } },
    update: {},
    create: { conversationId: convo.id, userId: me.id, role: 'member' },
  });
  await prisma.membership.upsert({
    where: { conversationId_userId: { conversationId: convo.id, userId: aarav.id } },
    update: {},
    create: { conversationId: convo.id, userId: aarav.id, role: 'member' },
  });

  // Messages (idempotent-ish: check any message exists first)
  const count = await prisma.message.count({ where: { conversationId: convo.id } });
  if (count === 0) {
    await prisma.message.create({
      data: {
        conversationId: convo.id,
        senderDeviceId: aaravDevice.id,
        body: 'Hey! How are you?',
      },
    });
    await prisma.message.create({
      data: {
        conversationId: convo.id,
        senderDeviceId: meDevice.id,
        body: 'All good. You?',
      },
    });
  }

  console.log('Seeded users, devices, conversation, and messages.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

