import React, { useState, useContext, useEffect } from 'react';
import ProblemCard from './ProblemCard';
import ProblemModal from './ProblemModal';
import FilterSidebar from './FilterSidebar';
import { ThemeContext } from '../context/ThemeContext';

const ProblemFeed = ({ searchQuery }) => {
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [filters, setFilters] = useState({
    sortBy: 'score',
    sources: [],
    categories: [],
    minScore: 0,
    metrics: []
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const { isDarkMode } = useContext(ThemeContext);

  useEffect(() => {
    const mockProblems = [
      {
        id: 1,
        title: "Creators hate manual timestamps for long-form videos",
        concept: "ChapterCraft",
        description: "Editing 60-90min podcasts and adding structured chapters is tedious and inconsistent across platforms.",
        score: 25,
        mentions: 5,
        frustration: 3,
        reach: 4,
        category: "Technology",
        sources: ["Reddit", "Twitter"],
        sentiment: {
          overall: "negative",
          reddit: "negative",
          twitter: "neutral"
        },
        userQuotes: [
          {
            text: "I spend hours manually adding timestamps to my 2-hour podcast. There has to be a better way!",
            author: "PodcastCreator",
            source: "Reddit",
            sentiment: "negative"
          },
          {
            text: "The current tools are so clunky. I'd pay good money for something that just works.",
            author: "ContentMaker",
            source: "Twitter",
            sentiment: "negative"
          }
        ],
        relatedDiscussions: [
          {
            title: "Best podcast editing tools 2024",
            source: "Reddit",
            score: 18,
            participants: 45
          }
        ],
        marketAnalysis: {
          targetAudience: "Content creators, podcasters, YouTubers",
          competitionLevel: "Medium - existing tools but room for improvement"
        },
        exampleMentions: [
          { source: "reddit", text: "link1", link: "#" },
          { source: "x", text: "link1", link: "#" }
        ],
        timestamp: "2 hours ago"
      },
      {
        id: 2,
        title: "Finding reliable local service providers quickly",
        concept: "LocalTrust",
        description: "People struggle to find trustworthy local service providers for home repairs, cleaning, and maintenance.",
        score: 22,
        mentions: 4,
        frustration: 4,
        reach: 5,
        category: "Business",
        sources: ["Reddit", "Twitter"],
        sentiment: {
          overall: "negative",
          reddit: "negative",
          twitter: "negative"
        },
        userQuotes: [
          {
            text: "I've been burned by so many contractors. Need a reliable way to find good ones.",
            author: "Homeowner123",
            source: "Reddit",
            sentiment: "negative"
          }
        ],
        relatedDiscussions: [
          {
            title: "How to find trustworthy contractors",
            source: "Reddit",
            score: 15,
            participants: 32
          }
        ],
        marketAnalysis: {
          targetAudience: "Homeowners, property managers, small businesses",
          competitionLevel: "High - many existing platforms"
        },
        exampleMentions: [
          { source: "reddit", text: "link1", link: "#" },
          { source: "x", text: "link1", link: "#" }
        ],
        timestamp: "4 hours ago"
      },
      {
        id: 3,
        title: "Personal finance management for freelancers",
        concept: "FreelanceFlow",
        description: "Freelancers need better tools to track income, expenses, and taxes across multiple income streams.",
        score: 28,
        mentions: 5,
        frustration: 4,
        reach: 4,
        category: "Finance",
        sources: ["Reddit", "GitHub"],
        sentiment: {
          overall: "negative",
          reddit: "negative",
          github: "neutral"
        },
        userQuotes: [
          {
            text: "Managing taxes as a freelancer is a nightmare. Need something that handles multiple income sources.",
            author: "FreelanceDev",
            source: "Reddit",
            sentiment: "negative"
          }
        ],
        relatedDiscussions: [
          {
            title: "Freelancer tax tools comparison",
            source: "Reddit",
            score: 22,
            participants: 67
          }
        ],
        marketAnalysis: {
          targetAudience: "Freelancers, contractors, gig workers",
          competitionLevel: "Medium - some tools exist but could be improved"
        },
        exampleMentions: [
          { source: "reddit", text: "link1", link: "#" },
          { source: "github", text: "link1", link: "#" }
        ],
        timestamp: "6 hours ago"
      },
      {
        id: 4,
        title: "Healthy meal planning for busy professionals",
        concept: "MealMaster",
        description: "Professionals struggle to plan and prepare healthy meals while managing busy work schedules.",
        score: 20,
        mentions: 3,
        frustration: 3,
        reach: 4,
        category: "Health",
        sources: ["Reddit", "Twitter"],
        sentiment: {
          overall: "neutral",
          reddit: "neutral",
          twitter: "neutral"
        },
        userQuotes: [
          {
            text: "I want to eat healthy but don't have time to plan meals. Need something simple.",
            author: "BusyProfessional",
            source: "Reddit",
            sentiment: "neutral"
          }
        ],
        relatedDiscussions: [
          {
            title: "Quick healthy meal ideas for busy people",
            source: "Reddit",
            score: 12,
            participants: 28
          }
        ],
        marketAnalysis: {
          targetAudience: "Busy professionals, health-conscious individuals",
          competitionLevel: "High - many meal planning apps exist"
        },
        exampleMentions: [
          { source: "reddit", text: "link1", link: "#" },
          { source: "x", text: "link1", link: "#" }
        ],
        timestamp: "8 hours ago"
      },
      {
        id: 5,
        title: "Learning new skills without overwhelming course content",
        concept: "SkillStream",
        description: "People want to learn new skills but get overwhelmed by lengthy courses and complex learning paths.",
        score: 26,
        mentions: 4,
        frustration: 4,
        reach: 5,
        category: "Education",
        sources: ["Reddit", "GitHub"],
        sentiment: {
          overall: "negative",
          reddit: "negative",
          github: "neutral"
        },
        userQuotes: [
          {
            text: "I start courses but never finish them. Need bite-sized learning that actually sticks.",
            author: "LifelongLearner",
            source: "Reddit",
            sentiment: "negative"
          }
        ],
        relatedDiscussions: [
          {
            title: "Best micro-learning platforms",
            source: "Reddit",
            score: 19,
            participants: 41
          }
        ],
        marketAnalysis: {
          targetAudience: "Students, professionals, lifelong learners",
          competitionLevel: "Medium - some platforms exist but room for innovation"
        },
        exampleMentions: [
          { source: "reddit", text: "link1", link: "#" },
          { source: "github", text: "link1", link: "#" }
        ],
        timestamp: "10 hours ago"
      },
      {
        id: 6,
        title: "Finding parking in crowded urban areas",
        concept: "ParkSmart",
        description: "Urban drivers waste time and money searching for parking spots in crowded city areas.",
        score: 24,
        mentions: 4,
        frustration: 5,
        reach: 3,
        category: "Technology",
        sources: ["Reddit", "Twitter"],
        sentiment: {
          overall: "negative",
          reddit: "negative",
          twitter: "negative"
        },
        userQuotes: [
          {
            text: "I spend 20 minutes every day looking for parking. This is ridiculous!",
            author: "CityDriver",
            source: "Reddit",
            sentiment: "negative"
          }
        ],
        relatedDiscussions: [
          {
            title: "Urban parking solutions discussion",
            source: "Reddit",
            score: 16,
            participants: 38
          }
        ],
        marketAnalysis: {
          targetAudience: "Urban drivers, city residents, commuters",
          competitionLevel: "High - many parking apps exist"
        },
        exampleMentions: [
          { source: "reddit", text: "link1", link: "#" },
          { source: "x", text: "link1", link: "#" }
        ],
        timestamp: "12 hours ago"
      }
    ];
    
    setProblems(mockProblems);
    setFilteredProblems(mockProblems);
  }, []);

  useEffect(() => {
    let filtered = problems;

    if (searchQuery) {
      filtered = filtered.filter(problem =>
        problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.concept.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.sources.some(source => source.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (filters.sources && filters.sources.length > 0) {
      filtered = filtered.filter(problem =>
        problem.sources.some(source => filters.sources.includes(source))
      );
    }

    if (filters.categories && filters.categories.length > 0) {
      filtered = filtered.filter(problem =>
        filters.categories.includes(problem.category)
      );
    }

    if (filters.minScore) {
      filtered = filtered.filter(problem => problem.score >= filters.minScore);
    }

    if (filters.sortBy) {
      filtered = [...filtered].sort((a, b) => {
        switch (filters.sortBy) {
          case 'score':
            return b.score - a.score;
          case 'mentions':
            return b.mentions - a.mentions;
          case 'frustration':
            return b.frustration - a.frustration;
          case 'reach':
            return b.reach - a.reach;
          case 'timestamp':
            return new Date(b.timestamp) - new Date(a.timestamp);
          default:
            return 0;
        }
      });
    }

    setFilteredProblems(filtered);
  }, [searchQuery, filters, problems]);

  const handleOpenModal = (problem) => {
    setSelectedProblem(problem);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedProblem(null);
    setIsModalOpen(false);
  };

  return (
    <div className="pt-20">
      <div className="mb-8">
        <h2 className={`text-3xl font-bold mb-2 theme-transition ${
          isDarkMode ? 'text-dark-text' : 'text-light-text'
        }`}>
          Problem Radar
        </h2>
        <p className={`text-opacity-70 theme-transition ${
          isDarkMode ? 'text-dark-text' : 'text-light-text'
        }`}>
          Discover trending problems and opportunities across the web
        </p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <FilterSidebar filters={filters} onFilterChange={setFilters} />
        </div>
        
        <div className="flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProblems.map(problem => (
              <ProblemCard 
                key={problem.id} 
                problem={problem} 
                onOpenModal={handleOpenModal}
              />
            ))}
          </div>
          
          {filteredProblems.length === 0 && (
            <div className="text-center py-12">
              <p className={`text-opacity-70 text-lg theme-transition ${
                isDarkMode ? 'text-dark-text' : 'text-light-text'
              }`}>
                No problems found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && selectedProblem && (
        <ProblemModal
          problem={selectedProblem}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default ProblemFeed;
