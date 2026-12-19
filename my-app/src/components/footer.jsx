import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import '../stylesheets/footer.css'

export function Footer() {
    return (
        <footer className="bottom-0 position-fixed w-100" data-bs-theme="dim">
            <div id="footer" className="container-fluid bg-body-tertiary text-body text-center p-3 border-top">
                <small className="text-body-secondary">
                    &copy; 2025 Copyright by Mesmer's Muse. All rights reserved.
                </small>
            </div>
        </footer>
    );
}
