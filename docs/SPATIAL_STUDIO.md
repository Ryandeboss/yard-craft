# Photo-based spatial renovation studio — proposed next direction

Owner clarified that the original simulator's essential interactive features should remain, but the initial property must come from an actual photograph. Current 2D editor is insufficient. Proposed staged 2.5D approach (not yet implemented or explicitly approved as final architecture): calibrated fixed-view camera, user-confirmed ground plane and scale, actual 3D assets with select/move/rotate/resize/delete, photo background, projected materials, contact shadows, occlusion masks, itemized estimates, undo/redo and original comparison. Preserve optional existing 3D sample and current photo editor until replacement passes tests.

Milestones:
S01 Calibrated photo-backed Three.js viewport, one known length or user-entered dimensions, fixed camera; preloaded real-photo demo.
S02 Raycast placement onto ground, reuse patio/drive/walk catalog and existing object models, transforms, selection, removal, undo/redo.
S03 Perspective-matched materials, lighting and depth-aware occlusion; export composited image.
S04 Optional promptable segmentation (SAM 2 Apache 2.0) and monocular depth (Depth Anything V2 Small Apache 2.0); verify inference performance, licensing and costs before provider adoption. Depth is approximate; no guaranteed measurements.
S05 Contractor estimate and multi-photo projects; browser screenshots, visual review and acceptance tests.
S06 Optional multi-view reconstruction and constrained navigation; only when capture coverage supports it. Single image cannot reveal hidden geometry.

Vercel hosts initial client-only studio. Consider a GPU inference provider or Python backend only if model testing requires one. Mapbox and mapping remain deferred. Do not deploy every commit. Do not represent hypothetical 3D reconstruction as implemented.
References: https://github.com/facebookresearch/sam2 ; https://github.com/DepthAnything/Depth-Anything-V2 ; https://threejs.org/docs/pages/Raycaster.html .
