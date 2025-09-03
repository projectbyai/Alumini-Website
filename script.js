/**
 * MPU Alumni Network - Main JavaScript File
 * 
 * This file handles all interactive functionality for the alumni website including:
 * - Dynamic content loading from JSON files
 * - Form submissions and validation
 * - Mobile menu functionality
 * - Smooth scrolling and animations
 * - Stats counter animations
 * - Page-specific content loading
 * 
 * Dependencies:
 * - Tailwind CSS for styling
 * - Font Awesome for icons
 * - AOS (Animate On Scroll) library
 * - Feather Icons (legacy support)
 */

// Initialize AOS and main functionality
document.addEventListener('DOMContentLoaded', function() {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
  });
  
  // Initialize Feather Icons
  feather.replace();
  
  // Mobile menu toggle
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
  
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
  
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
  
        // Close mobile menu if open
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
      }
    });
  });

  // Contact form handling
  const contactForm = document.querySelector('form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const firstName = this.querySelector('input[type="text"]').value;
      const email = this.querySelector('input[type="email"]').value;
      const message = this.querySelector('textarea').value;
      
      // Basic validation
      if (!firstName || !email || !message) {
        alert('Please fill in all required fields.');
        return;
      }
      
      // Simulate form submission
      const submitButton = this.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Sending...';
      submitButton.disabled = true;
      
      setTimeout(() => {
        alert('Thank you for your message! We\'ll get back to you soon.');
        this.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }, 2000);
    });
  }

  // Navbar scroll effect
  const navbar = document.querySelector('nav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.classList.add('bg-white/95');
        navbar.classList.remove('bg-white/90');
      } else {
        navbar.classList.add('bg-white/90');
        navbar.classList.remove('bg-white/95');
      }
    });
  }

  // Button click animations
  document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  });

  // Stats counter animation
  const statsCards = document.querySelectorAll('.stats-card');
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNumber = entry.target.querySelector('.text-3xl');
        const finalNumber = statNumber.textContent;
        animateCounter(statNumber, finalNumber);
        statsObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  statsCards.forEach(card => {
    statsObserver.observe(card);
  });

  function animateCounter(element, target) {
    const isPercentage = target.includes('%');
    const isPlus = target.includes('+');
    const numericValue = parseInt(target.replace(/[^\d]/g, ''));
    let current = 0;
    const increment = numericValue / 50;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        current = numericValue;
        clearInterval(timer);
      }
      
      let displayValue = Math.floor(current);
      if (isPercentage) {
        displayValue += '%';
      } else if (isPlus) {
        if (displayValue >= 1000) {
          displayValue = Math.floor(displayValue / 1000) + 'K+';
        } else {
          displayValue += '+';
        }
      }
      
      element.textContent = displayValue;
    }, 50);
  }

  // Load dynamic content from JSON files
  loadDynamicContent();

  function loadDynamicContent() {
    // Load news and announcements
    loadNews();
    
    // Load events
    loadEvents();
    
    // Load alumni stories
    loadStories();
    
    // Load job listings
    loadJobs();
    
    // Load blog posts
    loadBlogPosts();
    
    // Setup form handlers
    setupFormHandlers();
    
    // Initialize mobile menu for all pages
    initializeMobileMenu();
    
    // Initialize stats counter animation for all pages
    initializeStatsCounters();
  }

  // Load news and announcements
  function loadNews() {
    fetch('news.json')
      .then(response => response.json())
      .then(data => {
        const newsList = document.getElementById('news-list');
        if (newsList) {
          newsList.innerHTML = '';
          data.slice(0, 3).forEach(item => {
            const newsItem = document.createElement('div');
            newsItem.className = 'bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary';
            newsItem.innerHTML = `
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h4 class="font-bold text-lg mb-2">${item.title}</h4>
                  <p class="text-gray-600 mb-3">${item.description}</p>
                  <div class="flex items-center text-sm text-gray-500">
                    <i data-feather="calendar" class="w-4 h-4 mr-1"></i>
                    <span>${new Date(item.date).toLocaleDateString()}</span>
                    <span class="mx-2">•</span>
                    <span class="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">${item.category}</span>
                  </div>
                </div>
                ${item.featured ? '<div class="ml-4"><span class="bg-accent text-white px-2 py-1 rounded-full text-xs">Featured</span></div>' : ''}
              </div>
            `;
            newsList.appendChild(newsItem);
          });
          feather.replace();
        }
      })
      .catch(error => {
        console.error('Error loading news:', error);
        const newsList = document.getElementById('news-list');
        if (newsList) {
          newsList.innerHTML = '<div class="text-center text-gray-500">Unable to load news at this time.</div>';
        }
      });
  }

  // Load events
  function loadEvents() {
    fetch('events.json')
      .then(response => response.json())
      .then(data => {
        const today = new Date();
        const upcomingEvents = data.filter(event => new Date(event.date) > today);
        const pastEvents = data.filter(event => new Date(event.date) <= today);

        // Load upcoming events
        const upcomingContainer = document.getElementById('upcoming-events');
        if (upcomingContainer) {
          upcomingContainer.innerHTML = '';
          if (upcomingEvents.length === 0) {
            upcomingContainer.innerHTML = '<div class="text-center text-gray-500 py-8">No upcoming events scheduled.</div>';
          } else {
            upcomingEvents.slice(0, 3).forEach(event => {
              const eventCard = createEventCard(event, true);
              upcomingContainer.appendChild(eventCard);
            });
          }
        }

        // Load past events
        const pastContainer = document.getElementById('past-events');
        if (pastContainer) {
          pastContainer.innerHTML = '';
          if (pastEvents.length === 0) {
            pastContainer.innerHTML = '<div class="text-center text-gray-500 py-8">No past events to display.</div>';
          } else {
            pastEvents.slice(0, 3).forEach(event => {
              const eventCard = createEventCard(event, false);
              pastContainer.appendChild(eventCard);
            });
          }
        }

        // Populate event select dropdown
        const eventSelect = document.getElementById('event-select');
        if (eventSelect) {
          eventSelect.innerHTML = '<option value="">Choose an event...</option>';
          upcomingEvents.forEach(event => {
            const option = document.createElement('option');
            option.value = event.id;
            option.textContent = event.name;
            eventSelect.appendChild(option);
          });
        }
      })
      .catch(error => {
        console.error('Error loading events:', error);
        const containers = ['upcoming-events', 'past-events'];
        containers.forEach(id => {
          const container = document.getElementById(id);
          if (container) {
            container.innerHTML = '<div class="text-center text-gray-500">Unable to load events at this time.</div>';
          }
        });
      });
  }

  // Create event card element
  function createEventCard(event, isUpcoming) {
    const eventCard = document.createElement('div');
    eventCard.className = 'bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow';
    
    const statusBadge = isUpcoming 
      ? '<span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Upcoming</span>'
      : '<span class="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">Completed</span>';
    
    const registrationButton = isUpcoming && event.registrationOpen
      ? `<button class="mt-3 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
           Register (${event.currentAttendees}/${event.maxAttendees})
         </button>`
      : '';

    eventCard.innerHTML = `
      <div class="flex items-start justify-between mb-3">
        <h4 class="font-bold text-lg">${event.name}</h4>
        ${statusBadge}
      </div>
      <div class="space-y-2 text-sm text-gray-600 mb-3">
        <div class="flex items-center">
          <i data-feather="calendar" class="w-4 h-4 mr-2"></i>
          <span>${new Date(event.date).toLocaleDateString()}</span>
        </div>
        <div class="flex items-center">
          <i data-feather="clock" class="w-4 h-4 mr-2"></i>
          <span>${event.time}</span>
        </div>
        <div class="flex items-center">
          <i data-feather="map-pin" class="w-4 h-4 mr-2"></i>
          <span>${event.location}</span>
        </div>
      </div>
      <p class="text-gray-700 text-sm mb-3">${event.description}</p>
      <div class="flex items-center justify-between">
        <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">${event.category}</span>
        ${registrationButton}
      </div>
    `;
    
    feather.replace();
    return eventCard;
  }

  // Load alumni stories
  function loadStories() {
    fetch('stories.json')
      .then(response => response.json())
      .then(data => {
        const storiesList = document.getElementById('stories-list');
        if (storiesList) {
          storiesList.innerHTML = '';
          data.slice(0, 4).forEach(story => {
            const storyCard = document.createElement('div');
            storyCard.className = 'bg-white p-6 rounded-xl shadow-sm border border-gray-200';
            storyCard.innerHTML = `
              <div class="flex items-center mb-4">
                <img src="${story.image}" alt="${story.name}" class="w-12 h-12 rounded-full object-cover mr-4">
                <div>
                  <h4 class="font-bold">${story.name}</h4>
                  <p class="text-sm text-gray-600">${story.currentPosition}</p>
                  <p class="text-xs text-gray-500">Class of ${story.graduationYear}</p>
                </div>
              </div>
              <p class="text-gray-700 text-sm line-clamp-3">${story.story}</p>
              <div class="mt-3 flex flex-wrap gap-1">
                ${story.achievements.slice(0, 2).map(achievement => 
                  `<span class="text-xs bg-primary/10 text-primary px-2 py-1 rounded">${achievement}</span>`
                ).join('')}
              </div>
            `;
            storiesList.appendChild(storyCard);
          });
        }
      })
      .catch(error => {
        console.error('Error loading stories:', error);
        const storiesList = document.getElementById('stories-list');
        if (storiesList) {
          storiesList.innerHTML = '<div class="text-center text-gray-500">Unable to load stories at this time.</div>';
        }
      });
  }

  // Load job listings
  function loadJobs() {
    fetch('jobs.json')
      .then(response => response.json())
      .then(data => {
        const jobsList = document.getElementById('job-listings');
        if (jobsList) {
          jobsList.innerHTML = '';
          data.slice(0, 4).forEach(job => {
            const jobCard = document.createElement('div');
            jobCard.className = 'bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow';
            
            const remoteTag = job.remote ? '<span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Remote</span>' : '';
            
            jobCard.innerHTML = `
              <div class="flex items-start justify-between mb-4">
                <div>
                  <h4 class="font-bold text-lg mb-1">${job.title}</h4>
                  <p class="text-gray-600 font-medium">${job.company}</p>
                  <p class="text-sm text-gray-500">${job.location} • ${job.type}</p>
                </div>
                <div class="flex flex-col gap-1">
                  ${remoteTag}
                  <span class="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">${job.category}</span>
                </div>
              </div>
              
              <p class="text-gray-700 text-sm mb-4">${job.description}</p>
              
              <div class="mb-4">
                <h5 class="font-semibold text-sm mb-2">Requirements:</h5>
                <ul class="text-xs text-gray-600 space-y-1">
                  ${job.requirements.slice(0, 3).map(req => `<li>• ${req}</li>`).join('')}
                </ul>
              </div>
              
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-semibold text-primary">${job.salary}</p>
                  <p class="text-xs text-gray-500">Posted by ${job.postedBy}</p>
                </div>
                <button class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                  Apply Now
                </button>
              </div>
            `;
            jobsList.appendChild(jobCard);
          });
        }
      })
      .catch(error => {
        console.error('Error loading jobs:', error);
        const jobsList = document.getElementById('job-listings');
        if (jobsList) {
          jobsList.innerHTML = '<div class="text-center text-gray-500">Unable to load job listings at this time.</div>';
        }
      });
  }

  // Load blog posts
  function loadBlogPosts() {
    fetch('blog.json')
      .then(response => response.json())
      .then(data => {
        const blogContainer = document.getElementById('blog-posts');
        if (blogContainer) {
          blogContainer.innerHTML = '';
          data.slice(0, 3).forEach(post => {
            const blogCard = document.createElement('div');
            blogCard.className = 'bg-white p-4 rounded-xl shadow-sm border border-gray-200';
            blogCard.innerHTML = `
              <div class="flex items-start justify-between mb-2">
                <h4 class="font-bold text-sm">${post.title}</h4>
                ${post.featured ? '<span class="bg-accent text-white px-2 py-1 rounded-full text-xs">Featured</span>' : ''}
              </div>
              <p class="text-xs text-gray-600 mb-2">By ${post.author} • ${new Date(post.date).toLocaleDateString()}</p>
              <p class="text-gray-700 text-sm mb-3">${post.excerpt}</p>
              <div class="flex items-center justify-between">
                <span class="text-xs text-gray-500">${post.readTime}</span>
                <button class="text-primary hover:underline text-sm">Read More</button>
              </div>
            `;
            blogContainer.appendChild(blogCard);
          });
        }
      })
      .catch(error => {
        console.error('Error loading blog posts:', error);
        const blogContainer = document.getElementById('blog-posts');
        if (blogContainer) {
          blogContainer.innerHTML = '<div class="text-center text-gray-500">Unable to load blog posts at this time.</div>';
        }
      });
  }

  // Setup form handlers
  function setupFormHandlers() {
    // Event registration form
    const eventForm = document.getElementById('event-registration-form');
    if (eventForm) {
      eventForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Registering...';
        submitButton.disabled = true;
        
        setTimeout(() => {
          alert('Registration successful! You will receive a confirmation email shortly.');
          this.reset();
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 2000);
      });
    }

    // Story submission form
    const storyForm = document.getElementById('story-submission-form');
    if (storyForm) {
      storyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;
        
        setTimeout(() => {
          alert('Thank you for sharing your story! It will be reviewed and published soon.');
          this.reset();
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 2000);
      });
    }

    // Job application buttons
    document.addEventListener('click', function(e) {
      if (e.target.textContent === 'Apply Now') {
        e.preventDefault();
        alert('Application form would open here. This is a demo version.');
      }
    });

    // Additional form handlers for new pages
    setupAdditionalFormHandlers();
  }

  // Initialize mobile menu functionality for all pages
  function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', function() {
        // Toggle mobile menu visibility
        if (mobileMenu) {
          mobileMenu.classList.toggle('hidden');
        } else {
          // Create mobile menu if it doesn't exist
          createMobileMenu();
        }
      });
    }
  }

  // Initialize stats counter animation for all pages
  function initializeStatsCounters() {
    const statsElements = document.querySelectorAll('[data-target]');
    
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target.getAttribute('data-target');
          animateCounter(entry.target, target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statsElements.forEach(element => {
      statsObserver.observe(element);
    });
  }

  // Setup additional form handlers for new pages
  function setupAdditionalFormHandlers() {
    // Resume upload form
    const resumeForm = document.getElementById('resume-upload-form');
    if (resumeForm) {
      resumeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Uploading...';
        submitButton.disabled = true;
        
        setTimeout(() => {
          alert('Resume uploaded successfully! Recruiters can now view your profile.');
          this.reset();
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 2000);
      });
    }

    // Job alerts form
    const jobAlertsForm = document.getElementById('job-alerts-form');
    if (jobAlertsForm) {
      jobAlertsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Setting Up...';
        submitButton.disabled = true;
        
        setTimeout(() => {
          alert('Job alerts have been set up! You will receive notifications based on your preferences.');
          this.reset();
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 2000);
      });
    }

    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Signing In...';
        submitButton.disabled = true;
        
        setTimeout(() => {
          alert('Welcome back! You are now logged into the alumni portal.');
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 2000);
      });
    }

    // Registration form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
      registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const password = this.querySelector('input[type="password"]').value;
        const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
        
        if (password !== confirmPassword) {
          alert('Passwords do not match. Please try again.');
          return;
        }
        
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Creating Account...';
        submitButton.disabled = true;
        
        setTimeout(() => {
          alert('Account created successfully! Welcome to the MPU Alumni Network.');
          this.reset();
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 2000);
      });
    }
  }

  // Enhanced content loading for specific pages
  function loadPageSpecificContent() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
      case 'events.html':
        loadEventsPageContent();
        break;
      case 'stories.html':
        loadStoriesPageContent();
        break;
      case 'career.html':
        loadCareerPageContent();
        break;
      case 'about.html':
        loadAboutPageContent();
        break;
    }
  }

  // Load events page specific content
  function loadEventsPageContent() {
    fetch('events.json')
      .then(response => response.json())
      .then(data => {
        const eventsList = document.getElementById('events-list');
        if (eventsList) {
          eventsList.innerHTML = '';
          data.forEach(event => {
            const eventCard = createEventCard(event, new Date(event.date) > new Date());
            eventsList.appendChild(eventCard);
          });
        }
      })
      .catch(error => console.error('Error loading events page content:', error));
  }

  // Load stories page specific content
  function loadStoriesPageContent() {
    fetch('stories.json')
      .then(response => response.json())
      .then(data => {
        // Load featured stories
        const featuredStories = document.getElementById('featured-stories');
        if (featuredStories) {
          featuredStories.innerHTML = '';
          data.filter(story => story.featured).forEach(story => {
            const storyCard = createFeaturedStoryCard(story);
            featuredStories.appendChild(storyCard);
          });
        }

        // Load recent stories
        const recentStories = document.getElementById('recent-stories');
        if (recentStories) {
          recentStories.innerHTML = '';
          data.filter(story => !story.featured).slice(0, 6).forEach(story => {
            const storyCard = createRecentStoryCard(story);
            recentStories.appendChild(storyCard);
          });
        }
      })
      .catch(error => console.error('Error loading stories page content:', error));
  }

  // Load career page specific content
  function loadCareerPageContent() {
    fetch('jobs.json')
      .then(response => response.json())
      .then(data => {
        const jobListings = document.getElementById('job-listings');
        if (jobListings) {
          jobListings.innerHTML = '';
          data.forEach(job => {
            const jobCard = createDetailedJobCard(job);
            jobListings.appendChild(jobCard);
          });
        }
      })
      .catch(error => console.error('Error loading career page content:', error));
  }

  // Load about page specific content
  function loadAboutPageContent() {
    fetch('news.json')
      .then(response => response.json())
      .then(data => {
        const newsList = document.getElementById('news-list');
        if (newsList) {
          newsList.innerHTML = '';
          data.slice(0, 5).forEach(item => {
            const newsCard = createNewsCard(item);
            newsList.appendChild(newsCard);
          });
        }
      })
      .catch(error => console.error('Error loading about page content:', error));
  }

  // Create featured story card
  function createFeaturedStoryCard(story) {
    const storyCard = document.createElement('div');
    storyCard.className = 'bg-white p-8 rounded-xl shadow-sm border border-gray-200';
    storyCard.innerHTML = `
      <div class="flex flex-col md:flex-row items-start gap-6">
        <div class="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
          <span class="text-white text-3xl font-bold">${story.name.split(' ').map(n => n[0]).join('')}</span>
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-bold">${story.name}</h3>
            <span class="bg-accent text-white px-3 py-1 rounded-full text-sm">Featured</span>
          </div>
          <p class="text-primary font-medium mb-1">${story.currentPosition}</p>
          <p class="text-gray-600 mb-4">Class of ${story.graduationYear} • ${story.degree}</p>
          <p class="text-gray-700 leading-relaxed mb-4">${story.story}</p>
          <div class="flex flex-wrap gap-2">
            ${story.achievements.map(achievement => 
              `<span class="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">${achievement}</span>`
            ).join('')}
          </div>
        </div>
      </div>
    `;
    return storyCard;
  }

  // Create recent story card
  function createRecentStoryCard(story) {
    const storyCard = document.createElement('div');
    storyCard.className = 'bg-white p-6 rounded-xl shadow-sm border border-gray-200';
    storyCard.innerHTML = `
      <div class="flex items-center mb-4">
        <div class="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center mr-4">
          <span class="text-white text-lg font-bold">${story.name.split(' ').map(n => n[0]).join('')}</span>
        </div>
        <div>
          <h4 class="font-bold text-lg">${story.name}</h4>
          <p class="text-gray-600 text-sm">${story.currentPosition}</p>
          <p class="text-gray-500 text-xs">Class of ${story.graduationYear}</p>
        </div>
      </div>
      <p class="text-gray-700 text-sm mb-3 line-clamp-3">${story.story}</p>
      <div class="flex flex-wrap gap-1">
        ${story.achievements.slice(0, 2).map(achievement => 
          `<span class="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded">${achievement}</span>`
        ).join('')}
      </div>
    `;
    return storyCard;
  }

  // Create detailed job card
  function createDetailedJobCard(job) {
    const jobCard = document.createElement('div');
    jobCard.className = 'bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow';
    
    const remoteTag = job.remote ? '<span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Remote</span>' : '';
    
    jobCard.innerHTML = `
      <div class="flex items-start justify-between mb-4">
        <div class="flex-1">
          <h3 class="text-xl font-bold mb-2">${job.title}</h3>
          <p class="text-primary font-semibold text-lg">${job.company}</p>
          <p class="text-gray-600">${job.location} • ${job.type}</p>
        </div>
        <div class="flex flex-col gap-2">
          ${remoteTag}
          <span class="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">${job.category}</span>
        </div>
      </div>
      
      <p class="text-gray-700 mb-4">${job.description}</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <h4 class="font-semibold mb-2">Requirements:</h4>
          <ul class="text-sm text-gray-600 space-y-1">
            ${job.requirements.map(req => `<li class="flex items-start"><span class="text-primary mr-2">•</span>${req}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-2">Benefits:</h4>
          <ul class="text-sm text-gray-600 space-y-1">
            ${job.benefits ? job.benefits.map(benefit => `<li class="flex items-start"><span class="text-secondary mr-2">•</span>${benefit}</li>`).join('') : '<li>Competitive package</li>'}
          </ul>
        </div>
      </div>
      
      <div class="flex items-center justify-between pt-4 border-t border-gray-200">
        <div>
          <p class="font-bold text-xl text-primary">${job.salary}</p>
          <p class="text-sm text-gray-500">Posted by ${job.postedBy} • ${job.postedDate || 'Recently'}</p>
        </div>
        <button class="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Apply Now
        </button>
      </div>
    `;
    return jobCard;
  }

  // Create news card
  function createNewsCard(item) {
    const newsCard = document.createElement('div');
    newsCard.className = 'bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary mb-4';
    newsCard.innerHTML = `
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <h4 class="font-bold text-lg mb-2">${item.title}</h4>
          <p class="text-gray-600 mb-3">${item.description}</p>
          <div class="flex items-center text-sm text-gray-500">
            <i class="fas fa-calendar mr-2"></i>
            <span>${new Date(item.date).toLocaleDateString()}</span>
            <span class="mx-2">•</span>
            <span class="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">${item.category}</span>
          </div>
        </div>
        ${item.featured ? '<div class="ml-4"><span class="bg-accent text-white px-3 py-1 rounded-full text-sm">Featured</span></div>' : ''}
      </div>
    `;
    return newsCard;
  }

  // Load page-specific content on page load
  loadPageSpecificContent();
});