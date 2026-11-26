// StatAtlas 入口：监听哈希变化，按路由渲染页面，并高亮当前导航。
import { ROUTES, currentRoute } from './views.js';

const view = document.getElementById('view');

function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  document.title = route.title;
  view.innerHTML = route.render();
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === path);
  });
  if (route.bind) route.bind();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
