import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

// Redesigning Health App (project1)
import health1 from '../../assets/projects/project-health_1.jpeg';
import health2 from '../../assets/projects/project-health_2.png';
import health3 from '../../assets/projects/project-health_3.png';

// NLP (project2)
import nlp1 from '../../assets/projects/project-nlp_1.png';
import nlp2 from '../../assets/projects/project-nlp_2.png';
import nlp3 from '../../assets/projects/project-nlp_3.png';
import nlp4 from '../../assets/projects/project-nlp_4.png';
import nlp5 from '../../assets/projects/project-nlp_5.png';

// Exploring Machine Learning Classifiers (project3)
import ml1 from '../../assets/projects/project-ml_1.png';
import ml2 from '../../assets/projects/project-ml_2.png';
import ml3 from '../../assets/projects/project-ml_3.png';
import ml4 from '../../assets/projects/project-ml_4.png';
import ml5 from '../../assets/projects/project-ml_5.png';

// Multi-Agent Systems in Computational Behavior Modeling (project4)
import cbm1 from '../../assets/projects/project-cbm_1.png';
import cbm2 from '../../assets/projects/project-cbm_2.png';
import cbm3 from '../../assets/projects/project-cbm_3.png';
import cbm4 from '../../assets/projects/project-cbm_4.png';
import cbm5 from '../../assets/projects/project-cbm_5.png';
import cbm6 from '../../assets/projects/project-cbm_6.png';
import cbm7 from '../../assets/projects/project-cbm_7.png';
import cbm8 from '../../assets/projects/project-cbm_8.png';
import cbm9 from '../../assets/projects/project-cbm_9.png';
import cbm10 from '../../assets/projects/project-cbm_10.png';
import cbm12 from '../../assets/projects/project-cbm_12.png';
import cbm13 from '../../assets/projects/project-cbm_13.png';
import cbm14 from '../../assets/projects/project-cbm_14.png';

interface Project {
  name: string;
  subtitle: string; // course name / type of project
  keywords: string[];
  links: { label: string; url: string }[]; // e.g. { label: 'Code', url: 'https://github.com/kmjhyn/repo' }
  images: string[]; // can be [] if there are no images
  sections: { title: string; content: string }[];
}

// ──────────────────────────────────────────────────────────────
// EDIT HERE: Course projects (M.C.S., University of Virginia)
// To add one: (1) put its images in src/assets/projects/ and import them above (optional),
// (2) copy an entry below and edit it. Add GitHub repos etc. under `links`, e.g.
//   links: [{ label: 'Code', url: 'https://github.com/kmjhyn/REPO' }, { label: 'Report', url: '...' }],
// Projects show in the order listed here.
// ──────────────────────────────────────────────────────────────
const projects: Project[] = [
  {
    name: 'Redesigning Health App',
    subtitle: 'HCI Course Final Project',
    keywords: ['Human Computer Interaction', 'UX & UI', 'Figma', 'Health', 'Personal Information'],
    links: [],
    images: [health1, health2, health3],
    sections: [
      {
        title: 'Objectives',
        content:
          'In a collaborative project for my Human Computer Interaction course, we redesigned a health app that was falling short in sharing crucial information to its users. The goal was to transform how the app informed users about the personal health data it collected and utilized.',
      },
      {
        title: 'Redesigning',
        content:
          'We used Figma to integrate user-friendly features: informative pop-ups that appeared at the moment of need, clear checkboxes for consent, easily recognizable info icons, an accessible FAQ section, and succinct bullet-point summaries replacing lengthy, jargon-filled text.',
      },
      {
        title: 'UX Study & Results',
        content:
          "To measure the impact of our redesign, my team and I created and executed a user experience survey with several tasks so that the participants tries the app. We meticulously crafted a blend of qualitative and quantitative questions, including ones that tested the user's actual understanding of the information provided by both the original and redesigned app, and their experiences with both apps. Our analysis revealed that while we had significantly improved users' understanding of the health information storage and usage policies, there was a nuanced distinction between understanding and awareness. This key finding showed the complexity of user engagement in reading privacy informations and the need for persistence in design.",
      },
    ],
  },
  {
    name: 'Sentiment Analysis on YouTube Comments',
    subtitle: 'Natural Language Processing Course Final Project',
    keywords: ['NLP', 'BERT', 'Transformers', 'Python', 'YouTube API'],
    links: [],
    images: [nlp1, nlp2, nlp3, nlp4, nlp5],
    sections: [
      {
        title: 'Project Overview',
        content:
          'In this project, my team and I built a sentiment analysis pipeline for short, informal texts using Twitter data and real-time YouTube comments. We compared traditional machine learning models with BERT to see which approach works better for classifying sentiment in short texts, and then extended the best model into a tool that can track sentiment not only overall, but also across specific subtopics (e.g., “risk”, “jobs”) and over time. Our main case study focused on public reactions to the “impact of AI” based on comments from trending YouTube videos.',
      },
      {
        title: 'Technical Implementation',
        content:
          'We used the Sentiment140 Twitter dataset (1.6M tweets, subsampled for computation) and a custom YouTube comments dataset collected via the YouTube Data API for videos related to “impact of AI.” After preprocessing (lowercasing, cleaning noise, converting emojis to sentiment words, keeping stopwords, and applying TF-IDF with uni- and bi-grams), we trained five machine learning classifiers (Naive Bayes, Linear SVC, Logistic Regression, Random Forest, Gradient Boosting) and fine-tuned a multilingual BERT model for comparison. We then selected the top-performing ML models and applied them to unseen YouTube data, added a subtopic module using keyword extraction (BERT-based similarity + word2vec relevance scoring) to filter highly relevant comments, and aggregated comments by year to analyze sentiment change over time. Finally, we visualized results as topic and subtopic sentiment charts, time-series plots, and word clouds to support more intuitive interpretation.',
      },
      {
        title: 'Key Findings and Results',
        content:
          'On the Twitter dataset, traditional ML models outperformed BERT: Logistic Regression achieved the highest accuracy (≈81%), while BERT reached about 66% on short, noisy tweets. When tested on real-time YouTube comments, Naive Bayes generalized best to unseen data, achieving the most reliable accuracy in a manually labeled subset, so we chose it as the final production model. Using this model, we found that overall sentiment toward the impact of AI was predominantly positive, with positive comments outnumbering negative ones for both the main topic and subtopics such as “risk” and “jobs,” and positive sentiment increasing in more recent years. The final system provides a multi-dimensional view of sentiment—by topic, subtopic, and timeline—along with key keywords driving each sentiment, making it easier for users to explore how public opinion evolves around complex issues.',
      },
    ],
  },
  {
    name: 'Exploring Machine Learning Classifiers',
    subtitle: 'Machine Learning Course Final Project',
    keywords: ['Machine Learning', 'Decision Tree', 'Random Forest', 'AdaBoost'],
    links: [],
    images: [ml1, ml2, ml3, ml4, ml5],
    sections: [
      {
        title: 'Objectives',
        content:
          'In our Machine Learning course, my team explored two MNIST datasets using various machine learning techniques. Our primary goal was to identify the most effective classifier and parameter settings for optimal data classification. My role in this project was focusing on in-depth experimentation of Decision Tree, Random Forest, and Boosting for analysis to uncover the best solutions.',
      },
      {
        title: 'Process',
        content:
          "I began by delving into the Decision Tree classifier, comparing different parameter combinations such as Gini index vs. Entropy, along with max_depth and min_samples_leaf, to ascertain the optimal setup through cross-validation. Building on this, I expanded my exploration to the Random Forest classifier, analyzing the effects of n_estimators and max_depth on model performance. The evaluation of classifier performance was comprehensive, based on a 10-fold Cross Validation in terms of accuracy, precision, recall, F1 score, and AUC to ensure a holistic understanding of each model's strengths and weaknesses. Moreover, I experimented with AdaBoost, a technique known for its ability to integrate multiple weak learners into a formidable ensemble model.",
      },
      {
        title: 'Results',
        content:
          "Through iterative experimentation, especially with the n_estimators parameter in AdaBoost, I found valuable insights into the characteristics of the datasets. Notably, the simplicity of dataset 1's patterns, which were effectively captured by a minimal number of weak learners before showing signs of overfitting. This project was not just an exercise in applying machine learning algorithms; it was a deep dive into the nuanced interplay between classifier parameters and dataset characteristics.",
      },
    ],
  },
  {
    name: 'Multi-Agent Systems in Computational Behavior Modeling',
    subtitle: 'Computational Behavior Modeling Course Final Project',
    keywords: ['Multi-agent Path Finding', 'TK Algorithm', 'A* Algorithm'],
    links: [],
    images: [
      cbm1,
      cbm2,
      cbm3,
      cbm4,
      cbm5,
      cbm6,
      cbm7,
      cbm8,
      cbm9,
      cbm10,
      cbm12,
      cbm13,
      cbm14,
    ],
    sections: [
      {
        title: 'Objectives',
        content:
          "In Computational Behavior Modeling course, my team and I aimed at finding the efficiency of state-of-the-art multi-agent pathfinding and pickup and delivery systems. Our work was centered around a comprehensive comparison and optimization of state-of-the-art multi-agent algorithms, including the TK algorithm, Reinforcement Learning, and a simple A* algorithm, all tailored to a specifically designed environment.",
      },
      {
        title: 'Results',
        content:
          'The results included detailed analysis and comparison of the TK algorithm against other algorithms we had implemented, highlighting nuanced performances and offering insights into their operational efficiencies. This project honed my problem-specification skills and deepened my understanding of how algorithmic choices interact with environment design.',
      },
    ],
  },
];

export function Projects() {
  const [selected, setSelected] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const currentProject = projects[selected];
  const imageCount = currentProject.images.length;

  const handleProjectChange = (index: number) => {
    setSelected(index);
    setCurrentImageIndex(0);
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % imageCount);
  const prevImage = () => setCurrentImageIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));

  const arrowClass =
    'flex-shrink-0 bg-white/90 hover:bg-white text-pine p-2 rounded-full shadow-md transition-all hover:shadow-lg';

  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Projects</h1>
        <p className="text-muted">Course projects from my M.C.S. at the University of Virginia.</p>
      </header>

      <div className="space-y-6">
        {/* Project selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {projects.map((project, index) => (
            <button
              key={project.name}
              onClick={() => handleProjectChange(index)}
              aria-pressed={selected === index}
              className={`px-4 py-3 rounded-md transition-colors text-left text-sm ${
                selected === index
                  ? 'bg-hunter text-white'
                  : 'bg-dust-light text-pine border border-dust hover:bg-dust'
              }`}
            >
              <span className="line-clamp-2">{project.name}</span>
            </button>
          ))}
        </div>

        {/* Project details */}
        <article className="border border-dust rounded-lg p-6 sm:p-8 space-y-8">
          <header className="space-y-3">
            <div>
              <h2 className="text-xl font-semibold">{currentProject.name}</h2>
              <p className="text-muted">{currentProject.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentProject.keywords.map((keyword) => (
                <span key={keyword} className="px-3 py-1 bg-dust-light border border-dust rounded-full text-sm">
                  {keyword}
                </span>
              ))}
            </div>
            {currentProject.links.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-1">
                {currentProject.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-hunter text-white hover:bg-fern transition-colors text-sm"
                  >
                    {link.label}
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            )}
          </header>

          {/* Image carousel */}
          {imageCount > 0 && (
            <div>
              <div className="flex items-center gap-3 bg-dust-light rounded-lg border border-dust p-3 sm:p-4">
                {imageCount > 1 && (
                  <button onClick={prevImage} className={arrowClass} aria-label="Previous image">
                    <ChevronLeft size={20} />
                  </button>
                )}
                <div className="flex-1 aspect-video bg-white rounded-lg border border-dust overflow-hidden flex items-center justify-center">
                  <img
                    src={currentProject.images[currentImageIndex]}
                    alt={`${currentProject.name} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
                {imageCount > 1 && (
                  <button onClick={nextImage} className={arrowClass} aria-label="Next image">
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>

              {imageCount > 1 && (
                <>
                  <p className="mt-2 text-center text-xs text-muted">
                    Image {currentImageIndex + 1} of {imageCount}
                  </p>
                  <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                    {currentProject.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        aria-label={`Show image ${index + 1}`}
                        className={`flex-shrink-0 w-12 h-12 rounded border-2 transition-all overflow-hidden ${
                          currentImageIndex === index ? 'border-hunter scale-105' : 'border-dust hover:border-sage'
                        }`}
                      >
                        <img src={image} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {currentProject.sections.map((section) => (
            <section key={section.title}>
              <h3 className="font-semibold mb-2">{section.title}</h3>
              <p className="leading-relaxed">{section.content}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
