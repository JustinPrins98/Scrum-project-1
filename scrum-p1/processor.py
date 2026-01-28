import os
import requests
from supabase import create_client, Client

# 1. Verbinding instellen
url: str = "https://zrasfueabdtxmvwhbvjt.supabase.co"
key: str = "sb_secret_FKd9JBUGxRv6XTKXMymozw_7ZTcUaw7"
supabase: Client = create_client(url, key)

def verwerk_nieuwe_meldingen():
    # 2. Haal alle meldingen op uit de tabel 'claims'
    # We sorteren op 'created_at' zodat de nieuwste bovenaan staat
    response = supabase.table("claims").select("*").order("created_at", desc=True).execute()
    
    meldingen = response.data

    if not meldingen:
        print("Geen meldingen gevonden.")
        return

    for melding in meldingen:
        print(f"--- Verwerking van claim van: {melding['naam']} ---")
        print(f"Polisnummer: {melding['polisnummer']}")
        
        foto_url = melding['bestands_url']
        bestandsnaam = foto_url.split('/')[-1] # Haal de naam uit de URL

        # 3. De foto downloaden naar je computer
        download_pad = f"./downloads/{bestandsnaam}"
        
        # Maak map aan als deze niet bestaat
        os.makedirs("./downloads", exist_ok=True)

        img_data = requests.get(foto_url).content
        with open(download_pad, 'wb') as handler:
            handler.write(img_data)
            
        print(f"Bestand opgeslagen als: {download_pad}")
        
        # HIER kun je nu je AI-model of OpenCV logica toevoegen
        # Bijvoorbeeld: analyseer_schade(download_pad)
    return meldingen


    

if __name__ == "__main__":
    meldingen = verwerk_nieuwe_meldingen()
    print(meldingen)
