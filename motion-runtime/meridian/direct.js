dome.position.copy(cam.position)
lens.value=i==14?9.8:cam.position.length()
r.setRenderTarget(target);r.render(s,cam);r.setRenderTarget(null);r.render(screen,ortho)

