alert("welcome to Design By Malaika");
const images = document.querySelectorAll(".image-container img");

images.forEach(img => {
  img.addEventListener("click", () => {
    alert("Beautiful design by Malaika ");
    const supabaseUrl = "PASTE_YOUR_PROJECT_URL";
const supabaseKey = "PASTE_YOUR_ANON_KEY";

const supabase = window.supabase.createClient(
  supabaseUrl,
  supabaseKey
);

  });
});


