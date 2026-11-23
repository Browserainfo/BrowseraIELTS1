/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const SPEAKING_BATCH_01: TestItem[] = [
  // =========================================================================
  // EASY TIER: Practice 1-5
  // =========================================================================
  {
    id: 'cd_speaking_p1',
    testNumber: 1,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 1: An Ambitious Career or Academic Project',
    description: 'Easy-tier IELTS Speaking test: everyday study/work warm-up, clear goal-based Part 2 cue card, and accessible Part 3 career questions.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p1',
      title: 'An Ambitious Career or Academic Project',
      part1Prompts: [
        {
          topic: 'Daily Study & Workplace Schedule',
          questions: [
            'Do you work or study at the moment, and what is your main daily routine?',
            'Which part of your job or classes do you enjoy the most?',
            'Do you prefer studying or working in the morning or later in the afternoon?'
          ]
        },
        {
          topic: 'Teamwork & Classmates',
          questions: [
            'Do you find it easy to get along with your coworkers or classmates?',
            'Do you prefer finishing small tasks alone or with a partner?',
            'What makes a group project enjoyable for you?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe an ambitious career or academic project you worked on',
        bulletPoints: [
          'What the project was about and where you worked on it',
          'Why you chose to set a high goal for this project',
          'What steps you took to finish it on time',
          'And explain how you felt when the project was completed.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Ambition, Goals & Teamwork',
        questions: [
          'Why do some young people set very high career goals right after finishing school?',
          'Is it helpful for teachers or managers to give rewards for hard work?',
          'What practical difficulties do people face when they work in a team for the first time?',
          'Do you think having a clear plan is important before starting a big task?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p2',
    testNumber: 2,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 2: A Memorable Journey Using Public Transportation',
    description: 'Easy-tier IELTS Speaking test: hometown transit warm-up, concrete travel cue card, and straightforward Part 3 transport questions.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p2',
      title: 'A Memorable Journey Using Public Transportation',
      part1Prompts: [
        {
          topic: 'Getting Around Town',
          questions: [
            'How do you usually travel to work, school, or city shops?',
            'Are buses or trains easy to catch near your home?',
            'Do you enjoy looking out the window while riding a bus or train?'
          ]
        },
        {
          topic: 'Short Weekend Trips',
          questions: [
            'Where did you go on your last short weekend trip?',
            'Do you prefer traveling with family members or with close friends?',
            'What items do you always pack in your day bag before leaving home?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe a memorable journey you made using public transportation',
        bulletPoints: [
          'Which type of transport you took and where you traveled',
          'Who accompanied you or sat near you during the trip',
          'What made the journey interesting or unforgettable',
          'And explain whether you would take that exact route again.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Public Transport & Everyday Travel',
        questions: [
          'Why do many families still prefer driving private cars instead of taking the bus?',
          'What simple improvements make train stations nicer for ordinary passengers?',
          'Do older people and young students use public transport for different reasons?',
          'In the future, will more commuters choose buses and subways over cars?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p3',
    testNumber: 3,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 3: A Piece of Modern Technology That Has Changed Your Daily Routine',
    description: 'Easy-tier IELTS Speaking test: household gadget warm-up, practical device cue card, and accessible Part 3 technology questions.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p3',
      title: 'A Piece of Modern Technology That Has Changed Your Daily Routine',
      part1Prompts: [
        {
          topic: 'Mobile Phones & Messaging',
          questions: [
            'How often do you check your phone during a normal day?',
            'Do you prefer sending quick text messages or calling friends by voice?',
            'Did you receive your first smartphone while you were still in school?'
          ]
        },
        {
          topic: 'Home Appliances & Comfort',
          questions: [
            'Which kitchen or home appliance helps your family save the most time?',
            'Can you cook a simple meal without looking up recipes online?',
            'Do you think homes today are much noisier or quieter than in the past?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe a piece of modern technology that has changed your daily routine',
        bulletPoints: [
          'What device or application it is and when you started using it',
          'How you use it from morning to evening',
          'What you used to do before you owned this technology',
          'And explain how it makes your daily life easier or better.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Everyday Gadgets & Modern Living',
        questions: [
          'Why are teenagers usually faster at learning new phone apps than their grandparents?',
          'Do smartphones help busy families stay closer, or do screens distract people at dinner?',
          'Are there any simple daily habits people should still practice without using apps?',
          'What household task would you most like a helpful robot to do for you?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p4',
    testNumber: 4,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 4: An Environmental Problem in Your Hometown and How It Can Be Solved',
    description: 'Easy-tier IELTS Speaking test: neighborhood & weather warm-up, local green issue cue card, and clear Part 3 environment questions.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p4',
      title: 'An Environmental Problem in Your Hometown and How It Can Be Solved',
      part1Prompts: [
        {
          topic: 'Hometown & Streets',
          questions: [
            'What kind of neighborhood do you live in, and is it peaceful or busy?',
            'Are there many tall trees and flower beds along the streets near your home?',
            'What is the nicest place to go for an evening walk in your town?'
          ]
        },
        {
          topic: 'Weather & Seasons',
          questions: [
            'Which season of the year brings the most pleasant weather in your city?',
            'What do people in your hometown usually wear when heavy rain arrives?',
            'Do you think summer temperatures where you live feel warmer now than before?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe an environmental problem in your hometown and how it can be solved',
        bulletPoints: [
          'What the local environmental issue is and where you notice it most',
          'How this problem affects neighbors, animals, or local streets',
          'What simple steps local residents or town leaders could take',
          'And explain why solving this issue matters to your community.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Clean Neighborhoods & Local Action',
        questions: [
          'Why is street littering still common in some busy city centers?',
          'What can primary schools teach young children about keeping parks clean?',
          'Is recycling glass and paper easy for most households where you live?',
          'Who should take the main lead in planting street trees: local residents or the city council?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p5',
    testNumber: 5,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 5: A Person Who Has Had a Significant Influence on Your Education',
    description: 'Easy-tier IELTS Speaking test: school memories warm-up, inspiring mentor cue card, and accessible Part 3 learning questions.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p5',
      title: 'A Person Who Has Had a Significant Influence on Your Education',
      part1Prompts: [
        {
          topic: 'Favorite School Subjects',
          questions: [
            'Which subject did you enjoy studying most when you were ten years old?',
            'Did you prefer reading printed textbooks or doing practical science projects?',
            'Do you still keep in touch with any friends from primary school?'
          ]
        },
        {
          topic: 'Homework & Study Habits',
          questions: [
            'Where in your house did you usually sit to finish school homework?',
            'Did you ever ask your parents or older siblings for help with difficult math sums?',
            'What kind of music, if any, helps you stay calm while reading?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe a person who has had a significant influence on your education',
        bulletPoints: [
          'Who this teacher, family member, or mentor was and how you met them',
          'What subject or life lesson they taught you',
          'What special way they encouraged you when you felt stuck',
          'And explain why you still remember their advice today.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Good Teachers & Learning Motivation',
        questions: [
          'What personal qualities make a school teacher popular and respected by students?',
          'Do students learn better when teachers are very strict or friendly and encouraging?',
          'How important are parents in helping children build good reading habits at home?',
          'Can video lessons ever completely replace having a live teacher in the classroom?'
        ]
      }
    }
  },

  // =========================================================================
  // MODERATE TIER: Practice 6-10
  // =========================================================================
  {
    id: 'cd_speaking_p6',
    testNumber: 6,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 6: A Traditional Cultural Festival or Celebration in Your Country',
    description: 'Moderate-tier IELTS Speaking test contrasting modern holiday spending with traditional community customs.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p6',
      title: 'A Traditional Cultural Festival or Celebration in Your Country',
      part1Prompts: [
        {
          topic: 'Public Holidays & Customs',
          questions: [
            'How do people in your city typically prepare their homes before a major annual holiday?',
            'Do you think younger families celebrate public festivals differently from their parents?',
            'What traditional dish or sweet is almost always served during festive gatherings?'
          ]
        },
        {
          topic: 'Gift Giving & Hospitality',
          questions: [
            'How do you decide whether to buy a practical gift or a sentimental one for relatives?',
            'When guests visit unexpectedly, how do households in your culture welcome them?',
            'Have digital greeting cards or money transfers changed traditional festive customs?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe a traditional cultural festival or celebration in your country',
        bulletPoints: [
          'When this festival takes place and what historical or seasonal event it marks',
          'What rituals, foods, music, or street decorations feature prominently',
          'How different generations take part in the celebrations',
          'And explain how public enthusiasm for this tradition has shifted over recent decades.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Cultural Continuity & Commercialization',
        questions: [
          'Why do many traditional festivals gradually become heavily commercialized retail events?',
          'Should municipal authorities spend public tax money funding heritage parades and street lights?',
          'How does rural-to-urban migration alter the way extended families celebrate annual holidays?',
          'Do international holidays celebrated online strengthen cultural exchange or crowd out local customs?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p7',
    testNumber: 7,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 7: A Historic Building or Monument You Visited and Found Fascinating',
    description: 'Moderate-tier IELTS Speaking test analyzing urban preservation versus modern residential redevelopment.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p7',
      title: 'A Historic Building or Monument You Visited and Found Fascinating',
      part1Prompts: [
        {
          topic: 'Architecture & City Landmarks',
          questions: [
            'Are there more glass high-rise blocks or historic brick buildings in your city center?',
            'When visiting an unfamiliar city, do you seek out museums first or walk old neighborhoods?',
            'What architectural features make a building feel welcoming rather than cold?'
          ]
        },
        {
          topic: 'Photographs & Memories',
          questions: [
            'Do you take lots of photographs while sightseeing, or prefer observing without a camera?',
            'How often do you actually organize and revisit digital travel albums afterwards?',
            'Why do old printed family photographs often feel more precious than phone snapshots?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe a historic building or monument you visited and found fascinating',
        bulletPoints: [
          'Where this structure stands and roughly when it was built',
          'What architectural materials, design details, or atmosphere stood out',
          'What original purpose the building served compared with how visitors use it today',
          'And explain why preserving structures like this helps modern residents understand the past.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Heritage Conservation vs Urban Growth',
        questions: [
          'When land in crowded cities becomes scarce, how should planners decide which old buildings deserve demolition vs protection?',
          'Does turning historic palaces and train halls into cafés or galleries help preserve them better than locking them as silent museums?',
          'Why are citizens often divided when modern glass extensions are added onto century-old landmarks?',
          'Should tourists pay higher admission fees than local citizens to fund monument repairs?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p8',
    testNumber: 8,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 8: A Skill You Learned Outside the Formal School System',
    description: 'Moderate-tier IELTS Speaking test comparing self-directed lifelong learning with classroom instruction.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p8',
      title: 'A Skill You Learned Outside the Formal School System',
      part1Prompts: [
        {
          topic: 'Practical Household Skills',
          questions: [
            'Have you ever learned how to fix a broken item at home using online video tutorials?',
            'Which practical everyday skill do you wish schools taught every teenager before graduation?',
            'Do you learn new software or hobbies faster by reading manuals or experimenting directly?'
          ]
        },
        {
          topic: 'Evening & Weekend Self-Improvement',
          questions: [
            'How do working adults in your circle usually spend spare evening hours?',
            'Have community workshops or short courses grown more popular recently?',
            'What stops busy professionals from sticking with a new hobby after the first month?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe a practical or creative skill you learned outside the formal school system',
        bulletPoints: [
          'What skill you acquired and what motivated you to start',
          'Who taught you or which informal resources guided your practice',
          'What initial mistakes or setbacks forced you to adjust your technique',
          'And explain how mastering this skill without grades or exams changed your confidence.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Informal Mastery & Lifelong Learning',
        questions: [
          'Why do many employers still hesitate to trust self-taught skills without formal university certificates?',
          'What differences exist between learning a craft through apprenticeship versus watching recorded video lessons?',
          'How does removing exam pressure influence curiosity and long-term retention among adult learners?',
          'Should governments offer paid study stipends so mid-career workers can retrain before automation disrupts their field?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p9',
    testNumber: 9,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 9: A Book or Article That Prompted You to Rethink Your Perspective',
    description: 'Moderate-tier IELTS Speaking test exploring reading habits, journalistic depth, and intellectual open-mindedness.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p9',
      title: 'A Book or Article That Prompted You to Rethink Your Perspective',
      part1Prompts: [
        {
          topic: 'Reading Formats & News Consumption',
          questions: [
            'Do you still enjoy holding printed paperback books, or do e-readers and audiobooks dominate your routine?',
            'How many minutes do you typically spend reading long articles rather than short news alerts?',
            'Did your childhood home contain bookshelves full of fiction or reference books?'
          ]
        },
        {
          topic: 'Public Libraries & Quiet Spaces',
          questions: [
            'What services besides book borrowing do modern community libraries offer in your area?',
            'Why do some university students prefer studying inside busy cafés instead of silent libraries?',
            'Have free online encyclopedias reduced how often young people visit physical reference rooms?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe a book, essay, or long article that prompted you to rethink your perspective',
        bulletPoints: [
          'What the text was about and why you picked it up',
          'What assumption or opinion you held before reading it',
          'Which specific argument or real-life story inside it challenged your thinking',
          'And explain how this shift in perspective influenced a decision or habit afterward.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Deep Reading & Perspective Shifts',
        questions: [
          'Why is it often uncomfortable for adults to admit that an old belief was mistaken?',
          'Does reading short social-media summaries weaken people’s patience for nuanced, book-length arguments?',
          'In what ways does reading fiction build empathy differently from reading factual history or sociology?',
          'How can educators encourage teenagers to evaluate contrasting viewpoints rather than seeking articles that confirm existing opinions?'
        ]
      }
    }
  },
  {
    id: 'cd_speaking_p10',
    testNumber: 10,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Speaking',
    title: 'CD-IELTS Speaking Practice 10: An Outdoor Activity You Enjoy That Promotes Health and Fitness',
    description: 'Moderate-tier IELTS Speaking test balancing active lifestyle habits with urban infrastructure design.',
    durationMinutes: 15,
    totalQuestions: 12,
    speakingData: {
      id: 'cd_speaking_p10',
      title: 'An Outdoor Activity You Enjoy That Promotes Health and Fitness',
      part1Prompts: [
        {
          topic: 'Exercise & Active Commuting',
          questions: [
            'How do you stay physically active during busy work or exam weeks?',
            'Would you rather work out inside an air-conditioned gym or outdoors in a park?',
            'Do people in your neighborhood walk or cycle regularly for short errands?'
          ]
        },
        {
          topic: 'Spending Time in Nature',
          questions: [
            'How far do residents in your city have to travel to reach open hills, lakes, or forests?',
            'Does spending thirty minutes outside noticeably improve your concentration afterward?',
            'Are outdoor trails in your country crowded on sunny public holidays?'
          ]
        }
      ],
      part2CueCard: {
        topic: 'Describe an outdoor activity you enjoy that promotes health and fitness',
        bulletPoints: [
          'What the activity involves and where you normally practice it',
          'Whether special gear, weather conditions, or companions are required',
          'How it challenges your stamina compared with indoor fitness routines',
          'And explain what mental and physical benefits keep you coming back to it.'
        ],
        prepTimeSeconds: 60,
        speakTimeSeconds: 120
      },
      part3Discussion: {
        topic: 'Public Health & Urban Fitness Design',
        questions: [
          'Why have sedentary desk jobs made city park planning much more critical for public health than fifty years ago?',
          'Should health insurers offer discounted premiums to citizens who log regular preventative exercise?',
          'How do extreme heatwaves and winter air pollution limit outdoor exercise among low-income urban neighborhoods?',
          'What motivates older adults to stay socially active through walking clubs rather than exercising alone?'
        ]
      }
    }
  }
];
