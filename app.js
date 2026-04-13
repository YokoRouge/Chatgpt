const state = {
  posts: [
    {
      id: crypto.randomUUID(),
      author: '@waistbandwarrior',
      content: 'Gym class chaos today. One tug, three laughs, and a legendary comeback 😅 #PrankLife #HallwayHero',
      likes: 4,
      createdAt: Date.now() - 1200_000,
    },
    {
      id: crypto.randomUUID(),
      author: '@elasticenthusiast',
      content: 'Rate this strategy: surprise wedgie + instant apology + high five?',
      likes: 8,
      createdAt: Date.now() - 2600_000,
    },
  ],
};

const feedEl = document.querySelector('#feed');
const tagEl = document.querySelector('#tags');
const form = document.querySelector('#post-form');
const authorInput = document.querySelector('#author');
const contentInput = document.querySelector('#content');
const charCount = document.querySelector('#char-count');
const template = document.querySelector('#post-template');
const randomDareBtn = document.querySelector('#random-dare-btn');
const dareText = document.querySelector('#dare-text');
const deviantartFeed = document.querySelector('#deviantart-feed');
const refreshArtBtn = document.querySelector('#refresh-art-btn');

const dares = [
  'Dare: Do a silly runway walk while your friend gives a gentle waistband tug (consensual only). #WedgieDare',
  'Dare: Tell your funniest wedgie story in exactly 12 words. #StoryChallenge',
  'Dare: Rock mismatched socks and let the group vote your wedgie nickname. #CrewLaughs',
  'Dare: Ask a friend for the lightest wedgie prank and rate the surprise level 1-10. #PrankMeter',
  'Dare: Post a "before and after" reaction selfie (no wedgie pics) after a prank. #ReactionFace',
  'Dare: Drop a playful wedgie-themed pun in your next post. #PunPatrol',
  'Dare: Complete a dance move after a quick wedgie prank challenge. #DanceAndDare',
  'Dare: Start a kindness chain—every wedgie prank must end with a compliment. #FriendlyChaos',
];

const deviantartArtworks = [
  {
    title: 'Wedgie Prank Sketch Collection',
    artist: 'DA Tag: #wedgie',
    link: 'https://www.deviantart.com/tag/wedgie',
    colors: 'linear-gradient(135deg, #8c64ff, #4f2ab8)',
  },
  {
    title: 'Cartoon Wedgie Fan Art',
    artist: 'DA Tag: #wedgieart',
    link: 'https://www.deviantart.com/tag/wedgieart',
    colors: 'linear-gradient(135deg, #ff7ab6, #b32668)',
  },
  {
    title: 'Comedy Prank Illustration Picks',
    artist: 'DA Tag: #prankart',
    link: 'https://www.deviantart.com/tag/prankart',
    colors: 'linear-gradient(135deg, #47d5ff, #1577b3)',
  },
  {
    title: 'Playful Rivalry Drawings',
    artist: 'DA Tag: #schoolprank',
    link: 'https://www.deviantart.com/tag/schoolprank',
    colors: 'linear-gradient(135deg, #47e4b0, #1a8c61)',
  },
  {
    title: 'Funny Reaction Scene Art',
    artist: 'DA Tag: #comedyillustration',
    link: 'https://www.deviantart.com/tag/comedyillustration',
    colors: 'linear-gradient(135deg, #ffc84d, #c67b00)',
  },
  {
    title: 'Classic Prank Moment Fan Art',
    artist: 'DA Tag: #cartoonprank',
    link: 'https://www.deviantart.com/tag/cartoonprank',
    colors: 'linear-gradient(135deg, #8f9bff, #4051dc)',
  },
];

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderDeviantArtDisplay() {
  const spotlight = shuffle(deviantartArtworks).slice(0, 4);
  deviantartFeed.innerHTML = '';

  spotlight.forEach((art) => {
    const card = document.createElement('a');
    card.className = 'art-card';
    card.href = art.link;
    card.target = '_blank';
    card.rel = 'noreferrer noopener';

    card.innerHTML = `
      <div class="art-thumb" style="background: ${art.colors}">DeviantArt Spotlight</div>
      <div class="art-meta">
        <h3>${art.title}</h3>
        <p>${art.artist}</p>
      </div>
    `;

    deviantartFeed.appendChild(card);
  });
}

function getTags(posts) {
  const counts = new Map();
  const matcher = /#[\w-]+/g;

  posts.forEach((post) => {
    const tags = post.content.match(matcher) ?? [];
    tags.forEach((tag) => {
      const normalized = tag.toLowerCase();
      counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
    });
  });

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
}

function formatTime(ts) {
  const minutes = Math.floor((Date.now() - ts) / 60_000);
  if (minutes < 1) {
    return 'just now';
  }
  if (minutes < 60) {
    return `${minutes}m ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function renderTags() {
  const tags = getTags(state.posts);
  tagEl.innerHTML = '';

  if (tags.length === 0) {
    tagEl.innerHTML = '<li>No hashtags yet. Start one!</li>';
    return;
  }

  tags.forEach(([tag, count]) => {
    const li = document.createElement('li');
    li.textContent = `${tag} (${count})`;
    tagEl.appendChild(li);
  });
}

function renderPosts() {
  feedEl.innerHTML = '';

  [...state.posts]
    .sort((a, b) => b.createdAt - a.createdAt)
    .forEach((post) => {
      const node = template.content.firstElementChild.cloneNode(true);
      node.querySelector('.post-author').textContent = post.author;
      node.querySelector('.post-time').textContent = formatTime(post.createdAt);
      node.querySelector('.post-content').textContent = post.content;

      const likeBtn = node.querySelector('.like-btn');
      likeBtn.querySelector('span').textContent = post.likes;
      likeBtn.addEventListener('click', () => {
        post.likes += 1;
        likeBtn.querySelector('span').textContent = post.likes;
      });

      node.querySelector('.reply-btn').addEventListener('click', () => {
        contentInput.focus();
        contentInput.value = `@${post.author.replace('@', '')} `;
        updateCount();
      });

      feedEl.appendChild(node);
    });
}

function updateCount() {
  charCount.textContent = contentInput.value.length;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const author = authorInput.value.trim();
  const content = contentInput.value.trim();

  if (!author || !content) {
    return;
  }

  state.posts.push({
    id: crypto.randomUUID(),
    author: author.startsWith('@') ? author : `@${author}`,
    content,
    likes: 0,
    createdAt: Date.now(),
  });

  contentInput.value = '';
  updateCount();
  renderPosts();
  renderTags();
});

contentInput.addEventListener('input', updateCount);

randomDareBtn.addEventListener('click', () => {
  const randomDare = dares[Math.floor(Math.random() * dares.length)];
  dareText.textContent = randomDare;
  contentInput.value = randomDare;
  contentInput.focus();
  updateCount();
});

refreshArtBtn.addEventListener('click', renderDeviantArtDisplay);

renderPosts();
renderTags();
renderDeviantArtDisplay();
updateCount();
