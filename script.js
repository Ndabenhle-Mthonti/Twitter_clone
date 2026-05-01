document.addEventListener('DOMContentLoaded', function () {
  const toggleButton = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const body = document.body;
  const navHome = document.getElementById('nav-home');
  const navExplore = document.getElementById('nav-explore');
  const feedTitle = document.getElementById('feed-title');
  const homeFeed = document.getElementById('home-feed');
  const exploreFeed = document.getElementById('explore-feed');
  const openPostModalButton = document.getElementById('open-post-modal');
  const closePostModalButton = document.getElementById('close-post-modal');
  const postModal = document.getElementById('tweet-modal');
  const postModalBackdrop = document.getElementById('tweet-modal-backdrop');
  const tweetInput = document.getElementById('tweet-input');
  const submitPost = document.getElementById('submit-post');
  const tweetCount = document.getElementById('tweet-count');

  // Load saved theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeIcon) {
      themeIcon.textContent = 'light_mode';
    }
  }

  if (toggleButton) {
    toggleButton.addEventListener('click', function () {
      const isDark = body.classList.toggle('dark-mode');
      if (themeIcon) {
        themeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
      }
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  function setActiveNav(target) {
    if (!navHome || !navExplore || !feedTitle || !homeFeed || !exploreFeed) {
      return;
    }

    if (target === 'explore') {
      navExplore.classList.add('nav-link-active');
      navHome.classList.remove('nav-link-active');
      feedTitle.textContent = 'Explore';
      homeFeed.classList.add('d-none');
      exploreFeed.classList.remove('d-none');
      return;
    }

    navHome.classList.add('nav-link-active');
    navExplore.classList.remove('nav-link-active');
    feedTitle.textContent = 'Home';
    exploreFeed.classList.add('d-none');
    homeFeed.classList.remove('d-none');
  }

  function openPostModal() {
    if (!postModal) {
      return;
    }
    postModal.classList.remove('d-none');
    body.classList.add('modal-open');
    if (tweetInput) {
      tweetInput.focus();
    }
  }

  function closePostModal() {
    if (!postModal) {
      return;
    }
    postModal.classList.add('d-none');
    body.classList.remove('modal-open');
    if (tweetInput) {
      tweetInput.value = '';
    }
    if (tweetCount) {
      tweetCount.textContent = '0';
    }
  }

  function buildTweetCard(content) {
    const tweetCard = document.createElement('div');
    tweetCard.className = 'tweet-card px-3 py-3';
    tweetCard.innerHTML = `
      <div class="d-flex align-items-start">
        <img src="./Assets/EFF.jpg" class="rounded-circle me-2" width="50" alt="Your profile image">
        <div class="w-100">
          <div>
            <strong>You</strong>
            <span class="text-muted">@yourhandle · now</span>
          </div>
          <p class="mb-2">${content}</p>
          <div class="tweet-actions">
            <button class="tweet-action action-reply" type="button"><i class="bi bi-chat"></i><span>0</span></button>
            <button class="tweet-action action-repost" type="button"><i class="bi bi-arrow-repeat"></i><span>0</span></button>
            <button class="tweet-action action-like" type="button"><i class="bi bi-heart"></i><span>0</span></button>
            <button class="tweet-action action-view" type="button"><i class="bi bi-bar-chart"></i><span>0</span></button>
            <button class="tweet-action action-share" type="button"><i class="bi bi-upload"></i></button>
          </div>
        </div>
      </div>
    `;
    return tweetCard;
  }

  if (navHome) {
    navHome.addEventListener('click', function (event) {
      event.preventDefault();
      setActiveNav('home');
    });
  }

  if (navExplore) {
    navExplore.addEventListener('click', function (event) {
      event.preventDefault();
      setActiveNav('explore');
    });
  }

  if (openPostModalButton) {
    openPostModalButton.addEventListener('click', openPostModal);
  }

  if (closePostModalButton) {
    closePostModalButton.addEventListener('click', closePostModal);
  }

  if (postModalBackdrop) {
    postModalBackdrop.addEventListener('click', closePostModal);
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && postModal && !postModal.classList.contains('d-none')) {
      closePostModal();
    }
  });

  if (tweetInput && tweetCount) {
    tweetInput.addEventListener('input', function () {
      tweetCount.textContent = String(tweetInput.value.length);
    });
  }

  if (submitPost) {
    submitPost.addEventListener('click', function () {
      if (!tweetInput || !homeFeed) {
        return;
      }
      const content = tweetInput.value.trim();
      if (!content) {
        return;
      }

      const safeContent = content
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
        .replace(/\n/g, '<br>');

      const newTweetCard = buildTweetCard(safeContent);
      homeFeed.prepend(newTweetCard);
      setActiveNav('home');
      closePostModal();
    });
  }
});
