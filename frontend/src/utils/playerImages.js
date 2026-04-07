const proxy = (file) => `https://images.weserv.nl/?url=en.wikipedia.org/wiki/Special:FilePath/${file}&w=300&h=300&fit=cover`;

export const PLAYER_IMAGES = {
  "Virat Kohli": proxy("Virat_Kohli_portrait.jpg"),
  "Rohit Sharma": proxy("Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_(Cropped).jpg"),
  "Jasprit Bumrah": proxy("Jasprit_bumrah.jpg"),
  "Ruturaj Gaikwad": proxy("Ruturaj_Gaikwad_(1).jpg"),
  "Suryakumar Yadav": proxy("Surya_Kumar_Yadav.jpg"),
  "Sanju Samson": proxy("Sanju_Samson_(cropped).jpg"),
  "Rishabh Pant": proxy("Rishabh_Pant_in_2024.jpg"),
  "Shreyas Iyer": proxy("Shreyas_Iyer.jpg"),
  "KL Rahul": proxy("K._L._Rahul.jpg"),
  "Hardik Pandya": proxy("Hardik_Pandya.jpg"),
  "Shubman Gill": proxy("Shubman_Gill_2023_(cropped).jpg"),
  "Rashid Khan": proxy("Rashid_Khan_in_October_2023.jpg")
};
