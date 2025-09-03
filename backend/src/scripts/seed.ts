import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const sampleQuestions = [
  {
    text: "What does TOGAF stand for?",
    type: "MULTIPLE_CHOICE" as const,
    difficulty: "EASY" as const,
    explanation: "TOGAF stands for The Open Group Architecture Framework, which is an enterprise architecture methodology and framework.",
    options: [
      { text: "The Open Group Architecture Framework", isCorrect: true },
      { text: "Total Organizational Governance and Framework", isCorrect: false },
      { text: "Technical Operations Guide and Framework", isCorrect: false },
      { text: "The Optimized Group Architecture Format", isCorrect: false }
    ]
  },
  {
    text: "Which phase of the ADM focuses on Architecture Vision?",
    type: "MULTIPLE_CHOICE" as const,
    difficulty: "MEDIUM" as const,
    explanation: "Phase A (Architecture Vision) focuses on defining the scope, identifying stakeholders, and creating the Architecture Vision.",
    options: [
      { text: "Phase A - Architecture Vision", isCorrect: true },
      { text: "Phase B - Business Architecture", isCorrect: false },
      { text: "Phase C - Information Systems Architectures", isCorrect: false },
      { text: "Phase D - Technology Architecture", isCorrect: false }
    ]
  },
  {
    text: "The TOGAF ADM consists of 10 phases including the Requirements Management phase.",
    type: "TRUE_FALSE" as const,
    difficulty: "MEDIUM" as const,
    explanation: "True. The TOGAF ADM consists of 9 main phases (Preliminary through H) plus the Requirements Management phase, making 10 phases total.",
    options: [
      { text: "True", isCorrect: true },
      { text: "False", isCorrect: false }
    ]
  },
  {
    text: "Which of the following is NOT one of the four dimensions of architecture defined in TOGAF?",
    type: "MULTIPLE_CHOICE" as const,
    difficulty: "HARD" as const,
    explanation: "The four architecture domains in TOGAF are Business, Data, Application, and Technology. Security is considered a cross-cutting concern rather than a separate dimension.",
    options: [
      { text: "Business Architecture", isCorrect: false },
      { text: "Data Architecture", isCorrect: false },
      { text: "Security Architecture", isCorrect: true },
      { text: "Technology Architecture", isCorrect: false }
    ]
  },
  {
    text: "What is the primary purpose of the Enterprise Continuum in TOGAF?",
    type: "MULTIPLE_CHOICE" as const,
    difficulty: "MEDIUM" as const,
    explanation: "The Enterprise Continuum provides a classification system for architecture and solution artifacts, helping organizations understand how generic solutions can be leveraged and specialized.",
    options: [
      { text: "To provide a classification system for architecture artifacts", isCorrect: true },
      { text: "To define the project timeline", isCorrect: false },
      { text: "To manage stakeholder requirements", isCorrect: false },
      { text: "To control access to architecture documents", isCorrect: false }
    ]
  },
  {
    text: "Requirements Management is performed continuously throughout the ADM cycle.",
    type: "TRUE_FALSE" as const,
    difficulty: "EASY" as const,
    explanation: "True. Requirements Management is at the center of the ADM and operates continuously throughout all phases to ensure requirements are properly managed and traced.",
    options: [
      { text: "True", isCorrect: true },
      { text: "False", isCorrect: false }
    ]
  },
  {
    text: "Which phase of the ADM is focused on Migration Planning?",
    type: "MULTIPLE_CHOICE" as const,
    difficulty: "MEDIUM" as const,
    explanation: "Phase F (Migration Planning) focuses on creating the Implementation and Migration Plan, prioritizing projects, and confirming the roadmap.",
    options: [
      { text: "Phase E - Opportunities and Solutions", isCorrect: false },
      { text: "Phase F - Migration Planning", isCorrect: true },
      { text: "Phase G - Implementation Governance", isCorrect: false },
      { text: "Phase H - Architecture Change Management", isCorrect: false }
    ]
  },
  {
    text: "The TOGAF Reference Models include the Technical Reference Model (TRM) and which other model?",
    type: "MULTIPLE_CHOICE" as const,
    difficulty: "HARD" as const,
    explanation: "The TOGAF Foundation includes two reference models: the Technical Reference Model (TRM) and the Integrated Information Infrastructure Reference Model (III-RM).",
    options: [
      { text: "Business Reference Model (BRM)", isCorrect: false },
      { text: "Application Reference Model (ARM)", isCorrect: false },
      { text: "Integrated Information Infrastructure Reference Model (III-RM)", isCorrect: true },
      { text: "Service Reference Model (SRM)", isCorrect: false }
    ]
  },
  {
    text: "Gap Analysis is a technique used to compare the Baseline and Target Architectures.",
    type: "TRUE_FALSE" as const,
    difficulty: "EASY" as const,
    explanation: "True. Gap Analysis is a key technique in TOGAF used to identify gaps between the current (Baseline) and desired (Target) architecture states.",
    options: [
      { text: "True", isCorrect: true },
      { text: "False", isCorrect: false }
    ]
  },
  {
    text: "What is the purpose of the Preliminary Phase in the ADM?",
    type: "MULTIPLE_CHOICE" as const,
    difficulty: "MEDIUM" as const,
    explanation: "The Preliminary Phase prepares and initiates the architecture development cycle by establishing the architecture framework, principles, and governance approach.",
    options: [
      { text: "To create the Architecture Vision", isCorrect: false },
      { text: "To establish the architecture framework and governance", isCorrect: true },
      { text: "To develop the business architecture", isCorrect: false },
      { text: "To implement the target architecture", isCorrect: false }
    ]
  }
];

async function main() {
  console.log('🌱 Starting database seed...');

  try {
    // Create admin user
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);
    
    const adminUser = await prisma.user.upsert({
      where: { email: process.env.ADMIN_EMAIL || 'admin@togafmock.com' },
      update: {},
      create: {
        email: process.env.ADMIN_EMAIL || 'admin@togafmock.com',
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'User',
        role: 'ADMIN'
      }
    });

    console.log('✅ Admin user created:', adminUser.email);

    // Create sample regular user
    const sampleUserPassword = await bcrypt.hash('user123', 12);
    const sampleUser = await prisma.user.upsert({
      where: { email: 'user@togafmock.com' },
      update: {},
      create: {
        email: 'user@togafmock.com',
        password: sampleUserPassword,
        firstName: 'Sample',
        lastName: 'User',
        role: 'USER'
      }
    });

    console.log('✅ Sample user created:', sampleUser.email);

    // Create categories
    const categories = [
      {
        name: 'TOGAF Fundamentals',
        description: 'Basic concepts and principles of TOGAF'
      },
      {
        name: 'ADM Phases',
        description: 'Questions about the Architecture Development Method phases'
      },
      {
        name: 'Enterprise Continuum',
        description: 'Questions about the Enterprise Continuum and Architecture Repository'
      },
      {
        name: 'Architecture Governance',
        description: 'Questions about architecture governance and compliance'
      },
      {
        name: 'Reference Models',
        description: 'Questions about TOGAF reference models and standards'
      }
    ];

    const createdCategories = [];
    for (const category of categories) {
      const createdCategory = await prisma.category.upsert({
        where: { name: category.name },
        update: category,
        create: category
      });
      createdCategories.push(createdCategory);
    }

    console.log('✅ Categories created:', createdCategories.length);

    // Create questions
    const categoryMap = {
      'TOGAF Fundamentals': createdCategories.find(c => c.name === 'TOGAF Fundamentals')?.id,
      'ADM Phases': createdCategories.find(c => c.name === 'ADM Phases')?.id,
      'Enterprise Continuum': createdCategories.find(c => c.name === 'Enterprise Continuum')?.id,
      'Reference Models': createdCategories.find(c => c.name === 'Reference Models')?.id
    };

    const questionCategories = [
      'TOGAF Fundamentals', 'ADM Phases', 'ADM Phases', 'TOGAF Fundamentals',
      'Enterprise Continuum', 'ADM Phases', 'ADM Phases', 'Reference Models',
      'TOGAF Fundamentals', 'ADM Phases'
    ];

    for (let i = 0; i < sampleQuestions.length; i++) {
      const question = sampleQuestions[i];
      const categoryName = questionCategories[i];
      const categoryId = categoryMap[categoryName as keyof typeof categoryMap];

      if (!categoryId) {
        console.warn(`⚠️  Skipping question ${i + 1}: Category not found`);
        continue;
      }

      // Check if question already exists
      const existingQuestion = await prisma.question.findFirst({
        where: { text: question.text }
      });

      if (existingQuestion) {
        console.log(`⏭️  Question already exists: ${question.text.substring(0, 50)}...`);
        continue;
      }

      await prisma.question.create({
        data: {
          text: question.text,
          type: question.type,
          difficulty: question.difficulty,
          explanation: question.explanation,
          categoryId,
          options: {
            create: question.options
          }
        }
      });

      console.log(`✅ Question created: ${question.text.substring(0, 50)}...`);
    }

    console.log('🎉 Database seed completed successfully!');
    console.log('\n📋 Summary:');
    console.log(`👤 Admin user: ${adminUser.email} (password: ${process.env.ADMIN_PASSWORD || 'admin123'})`);
    console.log(`👤 Sample user: ${sampleUser.email} (password: user123)`);
    console.log(`📁 Categories: ${createdCategories.length}`);
    console.log(`❓ Questions: ${sampleQuestions.length}`);

  } catch (error) {
    console.error('❌ Error during seed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();