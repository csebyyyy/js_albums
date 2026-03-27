const albums = [
  { id: 1, band: "The Plan", title: "The Plan", year: "2001"},
  { id: 2, band: "Abbey Road", title: "The Beatles", year: "1969"},
  { id: 3, band: "The Cars", title: "The Cars", year: "1978"},
];

export const getAllAlbums = (req, res) => {
    res.status(200).json(albums);
}

export const getAlbumById = (req, res) => {
  const id = +req.params.id;
  const album = albums.find((x) => x.id == id);
  if (!album) {
    return res.status(404).json({ message: "Album not found" });
  }
  res.json(album);
};

export const saveAlbum = (req, res) => {
  const { band, title, year } = req.body;
  if (!band || !title || !year) {
    return res.status(400).json({ message: "Name, title or year required" });
  }
  const id = (albums[albums.length - 1]?.id || 0) + 1;
  const album = { id, band, title, year };
  albums.push(album);
  res.json({ album });
};

export const UpdateAllAlbumData = (req, res) => {
  const id = +req.params.id;
  const album = albums.find((x) => x.id === id);
  if (!album) {
    return res.status(404).json({ message: "Album not found" });
  }
  const band = req.body.name;
  const title = req.body.type;
  const year = req.body.type;
  if (!band || !title || !year) {
    return res.status(400).json({ message: "Name, title or year required" });
  }
  album.band = band;
  album.title = title;
  album.year = year;
  res.status(200).json({ message: "Update success" });
};

export const deleteAlbum = (req, res) => {
  const id = +req.params.id;
  const album = albums.find((x) => x.id === id);
  if (!album) {
    return res.status(404).json({ message: "Album not found" });
  }
  const index = albums.indexOf(car);
  albums.splice(index, 1);
  res.status(200).json({ message: "Delete success" });
};