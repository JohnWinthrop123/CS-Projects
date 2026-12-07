#Lists
songList = []
artistList = []
albumList = []



#Song Methods
def addSong(name, artist, album):
    songList.append(name)
    artistList.append(artist)
    albumList.append(album)

def removeSong(loco):
    songList.pop(loco)
    artistList.pop(loco)
    albumList.pop(loco)

def searchSong(name):
    return songList.index(name) 