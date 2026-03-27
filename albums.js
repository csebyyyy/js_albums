import { Router } from 'express'
import * as controller from '../controllers/albumsController.js';
const router = Router()

router.get('/', controller.getAllAlbums);
router.get('/:id', controller.getAlbumById);
router.post('/', controller.saveAlbum);
router.put("/:id", controller.UpdateAllAlbumData);
router.delete("/:id", controller.deleteAlbum);

export default router