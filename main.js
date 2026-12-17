
        function toggleModule(event) {
            event.stopPropagation();
            const module = event.target.closest('.module');
            if (module) {
                module.classList.toggle('completed');
                updateProgress();
                saveProgress();
            }
        }

        function toggleResources(event) {
            event.stopPropagation();
            const module = event.target.closest('.module');
            const resources = module.querySelector('.resources');
            const btn = event.target;
            
            if (resources.classList.contains('show')) {
                resources.classList.remove('show');
                btn.textContent = 'Resources';
            } else {
                resources.classList.add('show');
                btn.textContent = 'Hide';
            }
        }

        function updateProgress() {
            const modules = document.querySelectorAll('.module');
            const completedModules = document.querySelectorAll('.module.completed');
            const total = modules.length;
            const completed = completedModules.length;
            const percentage = Math.round((completed / total) * 100);

            document.getElementById('progress-count').textContent = completed;
            document.getElementById('total-count').textContent = total;
            document.getElementById('progress-fill').style.width = percentage + '%';
            document.getElementById('progress-fill').textContent = percentage + '%';
        }

        function saveProgress() {
            const modules = document.querySelectorAll('.module');
            const progress = [];
            modules.forEach((module, index) => {
                if (module.classList.contains('completed')) {
                    progress.push(index);
                }
            });
            const progressData = JSON.stringify(progress);
            const encoded = btoa(progressData);
            const url = new URL(window.location);
            url.searchParams.set('p', encoded);
            window.history.replaceState({}, '', url);
        }

        function loadProgress() {
            const url = new URL(window.location);
            const encoded = url.searchParams.get('p');
            if (encoded) {
                try {
                    const progressData = atob(encoded);
                    const progress = JSON.parse(progressData);
                    const modules = document.querySelectorAll('.module');
                    progress.forEach(index => {
                        if (modules[index]) {
                            modules[index].classList.add('completed');
                        }
                    });
                } catch (e) {
                    console.error('Error loading progress');
                }
            }
        }

        document.addEventListener('DOMContentLoaded', function() {
            loadProgress();
            updateProgress();
        });

// Persist progress between visits (localStorage)
(function () {
  var KEY = 'fxRoadmapProgress.v1';
  function modules() { return Array.prototype.slice.call(document.querySelectorAll('.module')); }
  function persist() {
    try {
      var done = [];
      modules().forEach(function (m, i) { if (m.classList.contains('completed')) done.push(i); });
      localStorage.setItem(KEY, JSON.stringify(done));
    } catch (e) { /* storage unavailable (e.g. private mode) */ }
  }
  function restore() {
    var done = [];
    try { done = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { done = []; }
    var list = modules();
    done.forEach(function (i) { if (list[i]) list[i].classList.add('completed'); });
    if (done.length && typeof updateProgress === 'function') updateProgress();
  }
  // Capture phase: module handlers may stop propagation
  document.addEventListener('click', function () { setTimeout(persist, 0); }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', restore); else restore();
})();
