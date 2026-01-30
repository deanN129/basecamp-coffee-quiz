# Coffee Personality Quiz - Requirements

## Overview
A "What's Your Coffee Personality?" quiz that recommends a coffee drink based on the user's personality. Users answer fun lifestyle questions, and at the end they discover their coffee personality with a drink recommendation.

---

## Personality → Coffee Pairings

| Personality | Coffee Drink | Tagline | Image |
|-------------|--------------|---------|-------|
| Bold Adventurer | Double Espresso | "You live for intensity" | espresso.jpg |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" | caramel-latte.jpg |
| Health Nut | Oat Milk Americano | "Wellness in every sip" | oat-milk-americano.jpg |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" | mocha.jpg |

---

## Result Display
**Single recommendation** - Show only the top matching personality.

Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

(Not percentages/breakdown)

---

## Visual Style
**Style 4: Warm & Cozy**
- Earth tones and soft cream colors
- Coffee-shop vibe
- Warm, inviting feel
- Soft gradients
- Rounded, friendly shapes
- Serif headings (Merriweather or similar)
- Clean sans-serif body text (Open Sans or similar)

Color palette inspiration:
- Background: #f5e6d3 (warm cream)
- Card background: #fffbf5 (soft white)
- Primary accent: #8b6f4e (coffee brown)
- Text: #5a4632 (dark brown)
- Borders: #e8ddd0 (light tan)

---

## Visual Elements
- **Images**: Yes - coffee photos for each result (stored in /images folder)
- **Icons**: Yes - emoji icons next to each answer option

---

## Quiz Questions

### Question 1: What's your ideal weekend morning?
| Answer | Icon | Maps to |
|--------|------|---------|
| Up early for a workout or adventure | 🏃 | Bold Adventurer |
| Slow brunch with pancakes and syrup | 🍰 | Sweet Enthusiast |
| Farmers market and meal prep | 🥗 | Health Nut |
| Sleep in, then pastries in bed | 🛋️ | Indulgent Treat |

### Question 2: You're picking a vacation. Where are you going?
| Answer | Icon | Maps to |
|--------|------|---------|
| Mountain trek or extreme sports trip | 🧗 | Bold Adventurer |
| All-inclusive resort with poolside drinks | 🏖️ | Sweet Enthusiast |
| Wellness retreat with yoga and hikes | 🧘 | Health Nut |
| Luxury hotel with room service and spa | 🏨 | Indulgent Treat |

### Question 3: It's Friday night. What sounds best?
| Answer | Icon | Maps to |
|--------|------|---------|
| Spontaneous concert or new bar | 🎸 | Bold Adventurer |
| Movie night with snacks and friends | 🍿 | Sweet Enthusiast |
| Evening bike ride or gym session | 🚴 | Health Nut |
| Couch, wine, and fancy dessert | 🍫 | Indulgent Treat |

### Question 4: What's your go-to comfort food?
| Answer | Icon | Maps to |
|--------|------|---------|
| Spicy wings or bold ramen | 🌶️ | Bold Adventurer |
| Cupcakes or cinnamon rolls | 🧁 | Sweet Enthusiast |
| Grain bowl or smoothie | 🥑 | Health Nut |
| Pizza with all the toppings | 🍕 | Indulgent Treat |

### Question 5: How do you handle a stressful day?
| Answer | Icon | Maps to |
|--------|------|---------|
| Hit the gym hard or go for a run | 💪 | Bold Adventurer |
| Treat yourself to something sweet | 🍪 | Sweet Enthusiast |
| Meditate or take a long walk | 🧘 | Health Nut |
| Bubble bath and comfort food | 🛁 | Indulgent Treat |

### Question 6: Pick a superpower:
| Answer | Icon | Maps to |
|--------|------|---------|
| Super speed | ⚡ | Bold Adventurer |
| Make anyone smile instantly | 💫 | Sweet Enthusiast |
| Perfect health forever | 🌿 | Health Nut |
| Unlimited luxury on demand | ✨ | Indulgent Treat |

---

## Quiz Logic
1. User answers all 6 questions
2. Each answer adds a point to its mapped personality
3. At the end, tally the scores
4. Display the personality with the highest score
5. If there's a tie, pick the first one encountered

---

## Technical Notes
- Framework: Next.js
- Images stored in: /images folder
- Mobile-responsive design
- Single-page quiz experience with smooth transitions
