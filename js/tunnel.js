/*
 * 首页头部的隧道动画。原样沿用旧官网 hexo-theme-react 主题的 tunnel 皮肤
 * （skins/tunnel.js，作者注明改自 http://codepen.io/teddarcuri/pen/jbEbyZ），
 * 搭配同一个主题自带的 three.js r58（/vendor/three-r58.min.js）。
 * 不要换成新版 three.js：新版的颜色和着色方式不同，画出来不是原来的样子。
 *
 * 和旧版相比只改了外围：不再依赖 jQuery；画布跟着头部区域的大小走；
 * 头部滚出屏幕或页面切到后台时暂停；系统开了“减少动态效果”时只画一帧。
 * 圆环的参数、位置、速度、材质都和旧版一样。
 */
(function () {
    var container = document.querySelector('[data-tunnel]');
    if (!container || !window.THREE) return;

    var renderer;
    try {
        renderer = new THREE.WebGLRenderer({antialias: true});
    } catch (e) {
        return; // 不支持 WebGL 时保留 CSS 背景色
    }
    if (!renderer.getContext || !renderer.getContext()) return;

    var camera = new THREE.PerspectiveCamera(80, 1, .1, 10000);
    var scene = new THREE.Scene();
    var mouseX = 0;
    var mouseY = 0;

    scene.add(camera);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    var text = {speed: .1, rotation: 1};

    // Normalmaterial
    var normalMaterial = new THREE.MeshNormalMaterial({});

    // Torus
    function Torus (f) {
        this.b = new THREE.Mesh(new THREE.TorusGeometry(160, 75, 2, 13), normalMaterial);
        this.b.position.x = 57 * Math.cos(f);
        this.b.position.y = 57 * Math.sin(f);
        this.b.position.z = f * 1.25;
        this.b.rotation.z = f * 0.03;
    }

    var numTorus = 120;
    var tabTorus = [];
    for (var i = 0; i < numTorus; i++) {
        tabTorus.push(new Torus(-i * 13));
        scene.add(tabTorus[i].b);
    }

    // Update
    function update () {
        for (var i = 0; i < numTorus; i++) {
            tabTorus[i].b.position.z += text.speed;
            tabTorus[i].b.rotation.z += i * text.rotation / 10000;
            if (tabTorus[i].b.position.z > 0) {
                tabTorus[i].b.position.z = -1000;
            }
        }
    }

    function resize () {
        var w = container.clientWidth;
        var h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    function draw () {
        camera.position.x += ( mouseX - camera.position.x ) * .05;
        camera.position.y += ( -mouseY - camera.position.y ) * .05;
        renderer.render(scene, camera);
    }

    resize();
    window.addEventListener('resize', resize, false);

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        draw();
        container.classList.add('is-ready');
        return;
    }

    // Render：和旧版一样每帧前进一步，只在头部可见、页面在前台时运行
    var visible = true;
    var running = false;
    function render () {
        if (!visible || document.hidden) {
            running = false;
            return;
        }
        requestAnimationFrame(render);
        draw();
        update();
    }
    function play () {
        if (running || !visible || document.hidden) return;
        running = true;
        render();
    }
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            play();
        }).observe(container);
    }
    document.addEventListener('visibilitychange', play);

    container.classList.add('is-ready');
    play();
})();
