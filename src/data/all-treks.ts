import { harishchandragadTrek } from './harishchandragad-trek';
import { rajgadTrek } from './rajgad-trek';
import { kalsubaiTrek } from './kalsubai-trek';

// Define simplified trek data for other treks (can be expanded later)
const tornaTrek = {
  ...rajgadTrek,
  id: 'torna-fort-trek',
  name: 'Torna Fort Trek',
  slug: 'torna-fort-trek-pune',
  altitude: '1403m',
  price: 1099,
  originalPrice: 1399,
  rating: 4.7,
  reviews: 98,
  overview: `Torna Fort, also known as Prachandagad, is one of the most historic forts in Maharashtra. Standing at 1,403 meters, this was the first fort captured by Chhatrapati Shivaji Maharaj at the young age of 16, marking the beginning of the Maratha Empire. The trek offers stunning views of the Sahyadri ranges and nearby forts like Rajgad and Raigad.

The fort complex is massive with several bastions, temples, and water cisterns. The trek is challenging with steep sections but rewards you with breathtaking panoramic views. Torna holds immense historical significance as it was the base for Shivaji Maharaj's early military campaigns.

The trekking route from Velhe village takes approximately 3-4 hours with a mix of rocky terrain and stone steps. The fort plateau is extensive, allowing for exploration of various structures including Zunjar Machi, Budhla Machi, and Konkan Darwaja. The Menghai Goddess temple at the summit is a major attraction.

During monsoons, the fort is covered in lush greenery with multiple waterfalls. Post-monsoon offers clear skies and excellent visibility. The trek is rated medium to hard difficulty and requires good fitness levels. Torna is perfect for history enthusiasts and adventure seekers looking for a challenging weekend trek near Pune.`,
};

const ratangadTrek = {
  ...kalsubaiTrek,
  id: 'ratangad-fort-trek',
  name: 'Ratangad Fort Trek',
  slug: 'ratangad-fort-trek-bhandardara',
  location: 'Bhandardara, Maharashtra',
  altitude: '1200m',
  price: 1399,
  originalPrice: 1699,
  rating: 4.8,
  reviews: 156,
  overview: `Ratangad Fort is a stunning hill fort located near Bhandardara in the Ahmednagar district of Maharashtra. Standing at an elevation of 1,200 meters, this fort is famous for its unique rock formation called "Nedhe" (eye of the needle) and offers spectacular views of the surrounding valleys and mountains.

The trek to Ratangad is considered moderate to difficult, with steep ascents and rocky patches. The highlight of this trek is the natural rock formation that resembles a large eye, through which trekkers can walk. The views from this point are absolutely mesmerizing, especially during sunrise and sunset.

The fort has historical significance dating back to the time of the Bahmani Sultanate and later became part of the Maratha Empire. The fort complex includes several caves that serve as camping spots, ancient water cisterns, and remnants of fortifications. The Amruteshwar Temple near the base village is worth visiting for its ancient architecture.

Ratangad is particularly popular during monsoons when the surrounding valleys are covered in lush greenery and waterfalls cascade down the cliffs. The trek combined with the Bhandardara lake and dam makes for a perfect weekend getaway. Night treks are also organized to catch the sunrise from the summit.`,
};

const sandhangadTrek = {
  ...kalsubaiTrek,
  id: 'sandhan-valley-trek',
  name: 'Sandhan Valley Trek',
  slug: 'sandhan-valley-trek-maharashtra',
  location: 'Ahmednagar, Maharashtra',
  altitude: '1200m',
  duration: '2 Days 1 Night',
  trekLength: '15 km',
  price: 2499,
  originalPrice: 2999,
  rating: 4.9,
  reviews: 189,
  overview: `Sandhan Valley, often called the "Valley of Shadows" or the "Grand Canyon of Maharashtra," is one of the most thrilling and unique treks in the Western Ghats. This water-carved valley stretches for about 2 kilometers with towering walls reaching heights of 200 feet on either side, creating a narrow gorge that offers an unparalleled trekking experience.

The trek combines rappelling, rock climbing, and valley traversing, making it an adventure-filled journey suitable for those seeking an adrenaline rush. The valley remains dark even during daytime due to the high walls blocking sunlight, hence the name "Valley of Shadows." The experience of walking through this narrow gorge with walls on both sides is truly unique.

Located near Samrad village in Ahmednagar district, Sandhan Valley is best accessed from Bhandardara. The trek typically spans two days with overnight camping inside the valley or at nearby plateaus. The trek involves descending into the valley via rappelling, traversing through the gorge, rock climbing sections, and ascending back via a different route.

The valley is formed by the Alang-Madan-Kulang mountain range and is a result of erosion over millions of years. The geological formations, rock strata, and the sheer scale of the valley walls make it a favorite among geology enthusiasts and photographers. During monsoons, a stream flows through the valley, adding to the challenge and adventure.

This trek requires good physical fitness, no fear of heights, and previous trekking experience is highly recommended. The combination of technical sections, camping in the valley, and the unique landscape makes Sandhan Valley one of the most sought-after adventure treks in Maharashtra.`,
};

const lohagadTrek = {
  ...rajgadTrek,
  id: 'lohagad-fort-trek',
  name: 'Lohagad Fort Trek',
  slug: 'lohagad-fort-trek-lonavala',
  location: 'Lonavala, Maharashtra',
  altitude: '1033m',
  trekLength: '3 km (one way)',
  difficulty: 'Easy' as const,
  price: 799,
  originalPrice: 999,
  rating: 4.6,
  reviews: 210,
  overview: `Lohagad Fort, meaning "Iron Fort," is one of the most accessible and popular trekking destinations near Pune and Mumbai. Located at an elevation of 1,033 meters above sea level, this historic fort near Lonavala offers an easy yet rewarding trek suitable for all age groups and fitness levels.

The fort has a rich history spanning several dynasties including the Satavahanas, Chalukyas, Rashtrakutas, and the Marathas. Chhatrapati Shivaji Maharaj captured this fort in 1648 AD and used it as a strategic location to keep watch over Pawna Lake and surrounding regions. The most famous structure on the fort is the Vinchu Kata (Scorpion's Tail), a long fortified spur that extends from the main fort.

The trek to Lohagad is relatively easy with well-laid stone steps for most of the way. Starting from Lohagad Wadi village, the trek takes about 1-1.5 hours to reach the summit. The trail passes through small villages, dense forests, and open grasslands. The fort plateau is expansive, allowing for leisurely exploration.

Key attractions include the four massive entry gates, Ganesh Darwaja, Hanuman Darwaja, ancient water tanks, and the famous Vinchu Kata. The views from the fort include Visapur Fort (twin fort), Pavana Lake, Tikona Fort, and the lush Sahyadri valleys. During monsoons, the fort is enveloped in clouds and mist, creating a magical atmosphere.

Lohagad is perfect for first-time trekkers, families with children, and anyone looking for a relaxed day trip. The easy accessibility from Mumbai and Pune makes it a favorite weekend destination. The combination of history, scenic beauty, and easy trekking makes Lohagad an ideal introduction to Sahyadri trekking.`,
};

const andharbanjungleTrek = {
  ...rajgadTrek,
  id: 'andharban-jungle-trek',
  name: 'Andharban Jungle Trek',
  slug: 'andharban-jungle-trek-tamhini',
  location: 'Tamhini, Maharashtra',
  altitude: '600m descent',
  trekLength: '13 km',
  difficulty: 'Medium' as const,
  duration: '1 Day',
  price: 1299,
  originalPrice: 1599,
  rating: 4.8,
  reviews: 167,
  overview: `Andharban, which translates to "Dark Forest," is one of the most unique and picturesque treks in the Western Ghats. Unlike traditional treks that involve climbing to a summit, Andharban is a descending trek through dense forests, starting from Pimpri village and descending approximately 600 meters to reach Bhira village near Bhira Dam.

The trek gets its name from the extremely dense canopy of trees that blocks sunlight, creating a mystical, dark atmosphere even during daytime. The 13-kilometer trail winds through pristine forests, crossing multiple streams, waterfalls, and offering spectacular valley views. The biodiversity along this route is remarkable, with numerous species of plants, butterflies, and birds.

What makes Andharban truly special is the constantly changing landscape. You'll trek through dense forests, open grasslands, rocky patches, and alongside cascading waterfalls. The trail is well-defined but requires good navigation skills. The descent can be tough on the knees, so trekking poles are highly recommended.

The views of the Konkan region from various viewpoints along the trek are breathtaking. On clear days, you can see the dam, surrounding villages, and endless green valleys stretching to the horizon. During monsoons, the trail comes alive with countless waterfalls, making it the most beautiful yet challenging time to trek.

The trek is best done during and immediately after monsoons (June to October) when the forest is lush and waterfalls are active. The unique descending nature, combined with dense forests and scenic beauty, makes Andharban a must-do trek for nature lovers and photography enthusiasts. The trek ends at Bhira Dam, providing a sense of accomplishment and beautiful lake views.`,
};

// Export all trek data
export const allTreksData: Record<string, any> = {
  'harishchandragad-sunrise-trek': harishchandragadTrek,
  '7': harishchandragadTrek, // Map card ID to trek data
  'rajgad-fort-trek': rajgadTrek,
  '1': rajgadTrek,
  'torna-fort-trek': tornaTrek,
  '2': tornaTrek,
  'kalsubai-peak-trek': kalsubaiTrek,
  '3': kalsubaiTrek,
  'ratangad-fort-trek': ratangadTrek,
  '4': ratangadTrek,
  'sandhan-valley-trek': sandhangadTrek,
  '5': sandhangadTrek,
  'lohagad-fort-trek': lohagadTrek,
  '6': lohagadTrek,
  'andharban-jungle-trek': andharbanjungleTrek,
  '8': andharbanjungleTrek,
};

export { harishchandragadTrek, rajgadTrek, kalsubaiTrek };
