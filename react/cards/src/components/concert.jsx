const FALLBACK_CONCERT_IMAGE =
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800";

const concerts = [
  {
    id: 1,
    artist: "ARIJIT SINGH",
    popularity: 99,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyUXnL2lIb24Bb0nDMu1ag5Cb9CBVFuXz8WEz9cnyEOQ&s=10",
    tags: ["LIVE CONCERT", "FAMILY FRIENDLY"],
    date: "28 December 2026",
    time: "6:30 PM - 10:30 PM",
    location: "Bengaluru, India",
  },
  {
    id: 2,
    artist: "A.R. RAHMAN",
    popularity: 98,
    image:
      "https://i0.wp.com/rahmaniac.com/wp-content/uploads/2017/06/AR_Gallery.jpg?resize=800%2C500&ssl=1",
    tags: ["LIVE IN CONCERT", "ALL AGES"],
    date: "6 February 2027",
    time: "6:30 PM - 10:00 PM",
    location: "Mumbai, India",
  },
  {
    id: 3,
    artist: "DILJIT DOSANJH",
    popularity: 97,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6LwSbeBawDWhPI09iloXu7I_mJZxiFG0AyEeFYGbT9A&s=10",
    tags: ["TOUR", "18+"],
    date: "3 January 2027",
    time: "7:00 PM - 10:30 PM",
    location: "New Delhi, India",
  },
  {
    id: 4,
    artist: "ANIRUDH RAVICHANDER",
    popularity: 95,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUExyv7g6s5bOgHG8QdySxMMNg7TeSMTodQlK_DfQK-Q&s=10",
    tags: ["LIVE CONCERT", "ALL AGES"],
    date: "22 January 2027",
    time: "6:30 PM - 10:30 PM",
    location: "Chennai, India",
  },
  {
    id: 5,
    artist: "SHREYA GHOSHAL",
    popularity: 94,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-nF8yujQZhdxPSQrbZwyqc2Oa5zBiWYuCPi_yI8JO2w&s",
    tags: ["LIVE CONCERT", "ALL AGES"],
    date: "9 January 2027",
    time: "6:00 PM - 9:30 PM",
    location: "Pune, India",
  },
  {
    id: 6,
    artist: "SONU NIGAM",
    popularity: 92,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6UQPvaGbs8sviWGt8uLHHGhia00J6BADXFZkKNKQBw&s=10",
    tags: ["LIVE CONCERT", "FAMILY FRIENDLY"],
    date: "24 January 2027",
    time: "7:00 PM - 10:00 PM",
    location: "Kolkata, India",
  },
  {
    id: 7,
    artist: "KARAN AUJLA",
    popularity: 91,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJW6PryoACGYQ8TDvcoiK0qG4P4cMJJCcc2_tBXEJf5Q&s",
    tags: ["TOUR", "18+"],
    date: "30 January 2027",
    time: "7:00 PM - 10:30 PM",
    location: "Chandigarh, India",
  },
  {
    id: 8,
    artist: "AP DHILLON",
    popularity: 90,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQos4-h4i7rCdF_U6Un7XwqRwi040XMnnVvtd7nRxys1Q&s=10",
    tags: ["HIP-HOP TOUR", "18+"],
    date: "20 February 2027",
    time: "7:30 PM - 11:00 PM",
    location: "Gurugram, India",
  },
  {
    id: 9,
    artist: "SHANKAR-EHSAAN-LOY",
    popularity: 89,
    image:
      "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=800",
    tags: ["LIVE CONCERT", "FAMILY FRIENDLY"],
    date: "26 February 2027",
    time: "6:30 PM - 10:00 PM",
    location: "Bengaluru, India",
  },
  {
    id: 10,
    artist: "SUNIDHI CHAUHAN",
    popularity: 88,
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800",
    tags: ["LIVE CONCERT", "ALL AGES"],
    date: "12 February 2027",
    time: "7:00 PM - 10:00 PM",
    location: "Ahmedabad, India",
  },
  {
    id: 11,
    artist: "DIVINE",
    popularity: 87,
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800",
    tags: ["HIP-HOP LIVE", "18+"],
    date: "12 March 2027",
    time: "7:30 PM - 10:30 PM",
    location: "Mumbai, India",
  },
  {
    id: 12,
    artist: "BADSHAH",
    popularity: 86,
    image:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800",
    tags: ["ARENA TOUR", "18+"],
    date: "2 April 2027",
    time: "7:30 PM - 11:00 PM",
    location: "New Delhi, India",
  },
  {
    id: 13,
    artist: "VISHAL-SHEKHAR",
    popularity: 85,
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
    tags: ["LIVE CONCERT", "ALL AGES"],
    date: "17 April 2027",
    time: "7:00 PM - 10:30 PM",
    location: "Hyderabad, India",
  },
  {
    id: 14,
    artist: "JUBIN NAUTIYAL",
    popularity: 84,
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800",
    tags: ["LIVE CONCERT", "ALL AGES"],
    date: "19 March 2027",
    time: "6:30 PM - 9:30 PM",
    location: "Lucknow, India",
  },
  {
    id: 15,
    artist: "NEHA KAKKAR",
    popularity: 83,
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
    tags: ["POP NIGHT", "ALL AGES"],
    date: "5 March 2027",
    time: "7:00 PM - 10:00 PM",
    location: "Indore, India",
  },
  {
    id: 16,
    artist: "PRATEEK KUHAD",
    popularity: 82,
    image:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800",
    tags: ["INDIE LIVE", "18+"],
    date: "15 January 2027",
    time: "7:30 PM - 10:30 PM",
    location: "Hyderabad, India",
  },
  {
    id: 17,
    artist: "ANUV JAIN",
    popularity: 81,
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800",
    tags: ["INDIE ACOUSTIC", "ALL AGES"],
    date: "26 March 2027",
    time: "7:00 PM - 9:30 PM",
    location: "Kochi, India",
  },
  {
    id: 18,
    artist: "AMIT TRIVEDI",
    popularity: 80,
    image:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800",
    tags: ["BOLLYWOOD LIVE", "ALL AGES"],
    date: "14 February 2027",
    time: "7:00 PM - 10:30 PM",
    location: "Jaipur, India",
  },
  {
    id: 19,
    artist: "RITVIZ",
    popularity: 78,
    image:
      "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=800",
    tags: ["ELECTRONIC", "18+"],
    date: "10 April 2027",
    time: "8:00 PM - 11:30 PM",
    location: "Goa, India",
  },
];

export { FALLBACK_CONCERT_IMAGE };
export default concerts;