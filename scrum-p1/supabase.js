const SUPABASE_URL = 'https://zrasfueabdtxmvwhbvjt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_fIC_zE-rO5tIza8PnCUQeQ_Iula77M6';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.querySelector('form');

form.addEventListener('submit', async (e) => {
    // We wachten heel even om validation.js de tijd te geven om isValid te checken
    // Als de browser HTML5 validatie gebruikt, stopt hij hier als velden leeg zijn.
    
    const fileInput = document.getElementById('damage-file');
    const file = fileInput.files[0];
    if (!file) return; // Stop als er geen bestand is

    console.log("Supabase upload start...");

    const fileName = `${Date.now()}_${file.name}`;
    
    // 1. Upload naar Storage
    const { data: uploadData, error: uploadError } = await supabaseClient.storage
        .from('claims_bewijs')
        .upload(fileName, file);

    if (uploadError) {
        console.error('Upload fout:', uploadError.message);
        return;
    }

    // 2. Krijg URL
    const { data: urlData } = supabaseClient.storage
        .from('claims_bewijs')
        .getPublicUrl(fileName);

    // 3. Insert in Database (Let op: tabelnaam moet 'claims' zijn in Supabase)
    const { error: dbError } = await supabaseClient
        .from('claims')
        .insert([{
            naam: document.getElementById('name').value,
            email: document.getElementById('email').value,
            polisnummer: document.getElementById('policy-number').value,
            bestands_url: urlData.publicUrl
        }]);

    if (dbError) {
        console.error('Database fout:', dbError.message);
    } else {
        alert('Schade succesvol opgeslagen in Supabase!');
    }
});