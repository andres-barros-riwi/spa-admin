import { router } from "../router";

const apiUrl = import.meta.env.VITE_API_URL;

const Login = {
    render() {
        return `
            <div class="bg-background min-h-screen flex items-center justify-center p-margin-mobile relative overflow-hidden">
    <!-- Atmospheric Background Decoration -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
        <div class="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-primary/5 blur-[120px] rounded-full"></div>
        <div class="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-secondary/5 blur-[120px] rounded-full"></div>
        <div class="absolute inset-0 bg-grain"></div>
    </div>
    <!-- Login Card Container -->
    <div class="w-full max-w-[440px] relative z-10">
        <!-- Logo Area -->
        <div class="flex flex-col items-center mb-xl">
            <div
                class="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-md shadow-lg shadow-primary/20">
                <span class="material-symbols-outlined text-on-primary" style="font-size: 28px;">shield_person</span>
            </div>
            <h1 class="font-headline-md text-headline-md text-on-surface tracking-tight">Garabato Admin</h1>
            <p class="font-body-sm text-body-sm text-on-surface-variant mt-xs">Gestión empresarial de alta precisión</p>
        </div>
        <!-- Main Card -->
        <div class="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-xl md:p-xl">
            <header class="mb-lg">
                <h2 class="font-headline-sm text-headline-sm text-on-surface">Bienvenido de nuevo</h2>
                <p class="font-body-sm text-body-sm text-on-surface-variant">Introduce tus credenciales para acceder</p>
            </header>
            <form action="#" class="space-y-md" id="loginForm">
                <!-- Email Field -->
                <div class="space-y-xs">
                    <label class="font-label-md text-label-md text-on-surface-variant" for="email">Email</label>
                    <div class="relative">
                        <span
                            class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">mail</span>
                        <input
                            class="w-full h-[48px] pl-10 pr-4 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                            id="email" name="email" placeholder="nombre@empresa.com" required="" type="email" />
                    </div>
                </div>
                <!-- Password Field -->
                <div class="space-y-xs">
                    <div class="flex justify-between items-center">
                        <label class="font-label-md text-label-md text-on-surface-variant"
                            for="password">Contraseña</label>
                        <a class="font-label-md text-label-md text-primary hover:underline transition-all"
                            href="#">¿Olvidaste tu contraseña?</a>
                    </div>
                    <div class="relative">
                        <span
                            class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">lock</span>
                        <input
                            class="w-full h-[48px] pl-10 pr-12 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                            id="password" name="password" placeholder="••••••••" required="" type="password" />
                        <button
                            class="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface-variant transition-colors"
                            onclick="togglePassword()" type="button">
                            <span class="material-symbols-outlined text-[20px]" id="passwordIcon">visibility</span>
                        </button>
                    </div>
                </div>
                <!-- Remember Me -->
                <div class="flex items-center space-x-sm pt-xs">
                    <input class="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary" id="remember"
                        type="checkbox" />
                    <label class="font-body-sm text-body-sm text-on-surface-variant cursor-pointer select-none"
                        for="remember">Recordar sesión en este dispositivo</label>
                </div>
                <!-- Action Button -->
                <button
                    class="w-full h-[48px] bg-primary text-on-primary font-label-md text-label-md rounded-lg shadow-sm hover:bg-on-primary-fixed-variant active:scale-[0.98] transition-all duration-200 mt-lg flex items-center justify-center gap-sm"
                    type="submit">
                    <span>Iniciar Sesión</span>
                    <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <div id="login-invalid" class="text-red-600 p-3 text-center hidden">
                    Usuario y/o Contraseña incorrectos.
                </div>
            </form>
            <!-- Footer Section -->
            <div class="mt-xl pt-lg border-t border-outline-variant">
                <div class="flex flex-col gap-md">
                    <button
                        class="w-full h-[44px] flex items-center justify-center gap-sm border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low transition-colors duration-200">
                        <svg class="w-5 h-5" viewbox="0 0 24 24">
                            <path
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                fill="#4285F4"></path>
                            <path
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                fill="#34A853"></path>
                            <path
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                                fill="#FBBC05"></path>
                            <path
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                fill="#EA4335"></path>
                        </svg>
                        Acceder con Google Workspace
                    </button>
                </div>
                <p class="text-center font-body-sm text-body-sm text-outline mt-lg">
                    ¿No tienes una cuenta? <a class="text-primary font-medium hover:underline" href="#">Contacta con tu
                        administrador</a>
                </p>
            </div>
        </div>
        <!-- System Status Mini Widget -->
        <div class="mt-lg flex justify-center gap-xl opacity-60">
            <div class="flex items-center gap-xs">
                <div class="w-2 h-2 rounded-full bg-green-500"></div>
                <span class="font-label-sm text-label-sm text-on-surface-variant">Sistemas OK</span>
            </div>
            <div class="flex items-center gap-xs">
                <span class="font-label-sm text-label-sm text-on-surface-variant">v4.2.1-Enterprise</span>
            </div>
        </div>
    </div>
    <!-- Security Badge (Bottom Right) -->
    <div
        class="fixed bottom-margin-desktop right-margin-desktop hidden lg:flex items-center gap-sm bg-white/50 backdrop-blur-sm px-md py-sm rounded-full border border-outline-variant">
        <span class="material-symbols-outlined text-outline text-[20px]">verified_user</span>
        <span class="font-label-sm text-label-sm text-on-surface-variant">Conexión cifrada de punto a punto
            AES-256</span>
    </div>
</div>
        `;
    },
    mounted() {
        const loginForm = document.getElementById('loginForm');

        loginForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const btn = this.querySelector('button[type="submit"]');
            const originalContent = btn.innerHTML;

            btn.disabled = true;
            btn.innerHTML = `
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Validando...
            `;

            const formData = new FormData(this);
            const { email, password } = Object.fromEntries(formData.entries())

            const response = await fetch(`${apiUrl}/users?email=${email}&password=${password}`);
            const data = await response.json();

            if (data.length === 0) {
                const errorMessage = document.getElementById('login-invalid');
                errorMessage.classList.remove('hidden');
                setTimeout(() => {
                    errorMessage.classList.add('hidden');
                }, 3000);

                btn.innerHTML = originalContent;
                btn.disabled = false;
                btn.classList.replace('bg-green-600', 'bg-primary');
                return;
            }

            const {password: _, ...userAuth} = data[0]; 

            localStorage.setItem('user', JSON.stringify(userAuth));

            setTimeout(() => {
                btn.innerHTML = `<span class="material-symbols-outlined">check_circle</span>`;
                btn.classList.replace('bg-primary', 'bg-green-600');
                setTimeout(() => {
                    btn.innerHTML = originalContent;
                    btn.disabled = false;
                    btn.classList.replace('bg-green-600', 'bg-primary');
                    history.pushState(null, null, 'admin');
                    router();
                }, 1000);
            }, 1500);

        });
    }
}

export default Login;