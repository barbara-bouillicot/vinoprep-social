python3 film.py test burgundy 0.5 5.6 9.8 13.8 18.2 22.5
python3 film.py test extradry 0.5 2.6 5 9 12.5 16.5
python3 film.py test port 0.5 2.8 6.5 12.8 16.5
python3 film.py test bordeaux 0.5 3.6 7.8 12.6 16.5
python3 film.py test blackgrapes 0.5 6.8 11.5 16 20
cd out; ffmpeg -y -loglevel error -i burgundy_sheet.jpg -i extradry_sheet.jpg -filter_complex vstack A.jpg; ffmpeg -y -loglevel error -i port_sheet.jpg -i bordeaux_sheet.jpg -i blackgrapes_sheet.jpg -filter_complex vstack=3 B.jpg
