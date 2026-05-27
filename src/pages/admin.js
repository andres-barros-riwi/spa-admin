import { router } from "../router";

const apiUrl = import.meta.env.VITE_API_URL;

const Admin = {
    render() {
        return `
            <div class="bg-background text-on-background min-h-screen flex overflow-hidden">
    <!-- SideNavBar (Predicted Component) -->
    <aside
        class="fixed left-0 top-0 h-full w-[240px] z-50 flex flex-col py-xl bg-inverse-surface dark:bg-surface-container-lowest shadow-sm">
        <div class="px-lg mb-xl">
            <div class="flex items-center gap-md">
                <div class="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center">
                    <span class="material-symbols-outlined text-on-primary-container" data-icon="shield">shield</span>
                </div>
                <div>
                    <h1 class="font-headline-sm text-headline-sm font-black text-on-primary-fixed">Management</h1>
                    <p class="font-label-sm text-label-sm text-surface-variant/70">Enterprise Tier</p>
                </div>
            </div>
        </div>
        <nav class="flex-grow">
            <!-- Active State Logic: User Directory is active -->
            <a class="text-surface-variant dark:text-on-surface-variant mx-2 my-1 flex items-center px-4 py-3 hover:bg-on-surface-variant/10 dark:hover:bg-surface-container-highest transition-all duration-200"
                href="#">
                <span class="material-symbols-outlined mr-md" data-icon="dashboard">dashboard</span>
                <span class="font-label-md text-label-md">Dashboard</span>
            </a>
            <a class="bg-primary-container text-on-primary-container rounded-lg mx-2 my-1 flex items-center px-4 py-3 translate-x-1 shadow-sm"
                href="#">
                <span class="material-symbols-outlined mr-md" data-icon="group"
                    style="font-variation-settings: 'FILL' 1;">group</span>
                <span class="font-label-md text-label-md">User Directory</span>
            </a>
            <a class="text-surface-variant dark:text-on-surface-variant mx-2 my-1 flex items-center px-4 py-3 hover:bg-on-surface-variant/10 dark:hover:bg-surface-container-highest transition-all duration-200"
                href="#">
                <span class="material-symbols-outlined mr-md" data-icon="security">security</span>
                <span class="font-label-md text-label-md">Role Access</span>
            </a>
            <a class="text-surface-variant dark:text-on-surface-variant mx-2 my-1 flex items-center px-4 py-3 hover:bg-on-surface-variant/10 dark:hover:bg-surface-container-highest transition-all duration-200"
                href="#">
                <span class="material-symbols-outlined mr-md" data-icon="history">history</span>
                <span class="font-label-md text-label-md">Audit Logs</span>
            </a>
        </nav>
        <div class="mt-auto border-t border-on-surface-variant/10 pt-md">
            <a class="text-surface-variant dark:text-on-surface-variant mx-2 my-1 flex items-center px-4 py-3 hover:bg-on-surface-variant/10 transition-all"
                href="#">
                <span class="material-symbols-outlined mr-md" data-icon="info">info</span>
                <span class="font-label-md text-label-md">System Status</span>
            </a>
            <button id="logout" class="text-surface-variant dark:text-on-surface-variant mx-2 my-1 flex items-center px-4 py-3 hover:bg-on-surface-variant/10 transition-all"
                >
                <span class="material-symbols-outlined mr-md" data-icon="logout">logout</span>
                <span class="font-label-md text-label-md">Logout</span>
            </button>
        </div>
    </aside>
    <!-- Main Content Area -->
    <main class="flex-grow ml-[240px] flex flex-col h-screen overflow-y-auto">
        <!-- TopAppBar (Predicted Component) -->
        <header
            class="flex justify-between items-center w-full h-16 px-margin-desktop sticky top-0 z-40 bg-surface dark:bg-surface-dim border-b border-outline-variant dark:border-outline">
            <div class="flex items-center">
                <span
                    class="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary mr-xl">UserCore
                    Admin</span>
                <div class="relative hidden lg:block">
                    <span
                        class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60"
                        data-icon="search">search</span>
                    <input
                        class="pl-10 pr-4 py-1.5 w-64 rounded-lg bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 text-body-sm font-body-sm"
                        placeholder="Buscar usuarios..." type="text" />
                </div>
            </div>
            <div class="flex items-center gap-md">
                <div class="flex items-center gap-xs">
                    <button class="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
                        <span class="material-symbols-outlined text-primary"
                            data-icon="notifications">notifications</span>
                    </button>
                    <button class="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
                        <span class="material-symbols-outlined text-primary" data-icon="help">help</span>
                    </button>
                    <button class="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
                        <span class="material-symbols-outlined text-primary" data-icon="settings">settings</span>
                    </button>
                </div>
                <div class="h-8 w-px bg-outline-variant mx-sm"></div>
                <div
                    class="flex items-center gap-sm cursor-pointer hover:bg-surface-container-high p-1 pr-3 rounded-full transition-colors">
                    <img alt="User profile" class="w-8 h-8 rounded-full object-cover"
                        data-alt="A professional headshot of a smiling man in his mid-30s with short hair and a clean-shaven face. The portrait is set against a soft, neutral studio background with high-key lighting that emphasizes a clean and modern professional aesthetic. The lighting is diffused, creating gentle shadows and a bright, approachable mood consistent with a high-end enterprise software interface."
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq0UCroUCnVXbnA1uPeH6flaqhIeyXImtZ_b1B3rzwDxv58ME--O3DkPvLyH3ukxbdnGP2BcPs1eL4yL35-PItYmi2oLpUmjsHulC1GIONXwP6SuBnsbYI0YuI01YK9JM3yQm61P9eOZQVnVL_yXimAn4fcrhNgbqdWrQKhs8DRKfexIYZkP5pRWwdGKDPOWTkJGaPGC3tsYlFzLmDoYjErEemDbsk5FGG4yvqFeuYBXbbh825dNrdWk5o2ES6vBtLQSMESboN2K_X" />
                    <span class="font-label-md text-label-md hidden md:block">Admin User</span>
                </div>
            </div>
        </header>
        <div class="p-margin-desktop space-y-xl">
            <!-- Page Header -->
            <section>
                <h2 class="font-headline-lg text-headline-lg text-on-surface">Directorio de Usuarios</h2>
                <p class="text-on-surface-variant font-body-md text-body-md">Administra los accesos, roles e información
                    de los integrantes de tu organización.</p>
            </section>
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-xl">
                <!-- 1. Agregar Usuario Form (Bento Style) -->
                <section class="xl:col-span-4 h-fit sticky top-[88px]">
                    <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm">
                        <div class="flex items-center gap-sm mb-lg border-b border-outline-variant pb-md">
                            <span class="material-symbols-outlined text-primary"
                                data-icon="person_add">person_add</span>
                            <h3 class="font-headline-sm text-headline-sm">Agregar Usuario</h3>
                        </div>
                        <form class="space-y-md" id="addUserForm">
                            <input type="hidden" name="id"/>
                            <div class="space-y-xs">
                                <label class="font-label-md text-label-md text-on-surface-variant block">Nombre
                                    Completo</label>
                                <input
                                    class="w-full h-10 px-md rounded-lg border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none text-body-sm transition-all"
                                    placeholder="Ej. Juan Pérez" type="text" name="name" required/>
                            </div>
                            <div class="space-y-xs">
                                <label class="font-label-md text-label-md text-on-surface-variant block">Correo
                                    Electrónico</label>
                                <input
                                    class="w-full h-10 px-md rounded-lg border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none text-body-sm transition-all"
                                    placeholder="juan@empresa.com" type="email" name="email" required/>
                            </div>
                            <div class="space-y-xs">
                                <label class="font-label-md text-label-md text-on-surface-variant block">Contraseña</label>
                                <input
                                    class="w-full h-10 px-md rounded-lg border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none text-body-sm transition-all" placeholder="••••••••" type="password" name="password" required/>
                            </div>
                            <div class="pt-md">
                                <button
                                    class="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-sm"
                                    type="submit">
                                    <span class="material-symbols-outlined text-[20px]" data-icon="save">save</span>
                                    Guardar Usuario
                                </button>
                            </div>
                        </form>
                    </div>
                    <!-- Decorative Card (Atmospheric) -->
                    <div class="mt-xl relative rounded-xl overflow-hidden h-40 group cursor-default">
                        <img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            data-alt="A clean, minimalist abstract background featuring soft waves of deep blue and pristine white. The aesthetic is smooth, corporate, and calm, reflecting a high-end data management software environment. The lighting is subtle and ambient, creating a professional atmosphere with clear gradients and no harsh edges."
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCToMGCmCENl5CcPb_jQCexxpv7lS5_HndwBBJqK1-4nDIrxpJek4QPQg9G5FCOJUUsUCo4CZxgPOTxlAMS0RmtyzE9lx9caOYU2fAk5bidJoDCmthD6nCGQGc_4uTKGw08k81RWP2teYjGiBoIWKSlht6JwDDRS_JWU4ag83F8pKSYB82IGVLO9ENHMjjsnA21rYXC6B_V6crqiUedWh96BxBoGQ5LmfB1PCHg6hkZZ9DjXRIdnUUg-VDW6UDDOPXt87gaqW3ZvRoN" />
                        <div class="absolute inset-0 bg-primary/40 backdrop-blur-[2px] flex flex-col justify-end p-lg">
                            <span class="font-label-md text-label-md text-on-primary-container">Estatus del
                                Sistema</span>
                            <div class="flex items-center gap-xs">
                                <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                                <span class="font-headline-sm text-headline-sm text-on-primary">Sincronizado</span>
                            </div>
                        </div>
                    </div>
                </section>
                <!-- 2. Lista de Usuarios Table -->
                <section class="xl:col-span-8">
                    <div
                        class="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
                        <div
                            class="px-lg py-md flex flex-col md:flex-row justify-between items-start md:items-center gap-md border-b border-outline-variant">
                            <h3 class="font-headline-sm text-headline-sm">Lista de Usuarios</h3>
                            <div class="flex items-center gap-sm">
                                <button
                                    class="flex items-center gap-xs px-md py-1.5 rounded-lg border border-outline text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-colors">
                                    <span class="material-symbols-outlined text-[18px]"
                                        data-icon="filter_list">filter_list</span>
                                    Filtrar
                                </button>
                                <button
                                    class="flex items-center gap-xs px-md py-1.5 rounded-lg border border-outline text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-colors">
                                    <span class="material-symbols-outlined text-[18px]"
                                        data-icon="download">download</span>
                                    Exportar
                                </button>
                            </div>
                        </div>
                        <div class="table-container overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr class="bg-surface-container-low border-b border-outline-variant">
                                        <th
                                            class="px-lg py-md font-label-md text-label-md text-on-surface-variant whitespace-nowrap">
                                            ID</th>
                                        <th
                                            class="px-lg py-md font-label-md text-label-md text-on-surface-variant whitespace-nowrap">
                                            Nombre</th>
                                        <th
                                            class="px-lg py-md font-label-md text-label-md text-on-surface-variant whitespace-nowrap">
                                            Email</th>
                                        <th
                                            class="px-lg py-md font-label-md text-label-md text-on-surface-variant whitespace-nowrap text-right">
                                            Acciones</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-outline-variant/50" id="table-users">
                                    
                                </tbody>
                            </table>
                        </div>
                        <div
                            class="px-lg py-md flex items-center justify-between border-t border-outline-variant bg-surface-bright">
                            <span class="font-label-sm text-label-sm text-on-surface-variant">Mostrando 4 de 128
                                usuarios</span>
                            <div class="flex gap-xs">
                                <button
                                    class="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container-high transition-colors disabled:opacity-30"
                                    disabled="">
                                    <span class="material-symbols-outlined text-[18px]"
                                        data-icon="chevron_left">chevron_left</span>
                                </button>
                                <button
                                    class="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-on-primary font-label-sm text-label-sm">1</button>
                                <button
                                    class="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container-high transition-colors font-label-sm text-label-sm">2</button>
                                <button
                                    class="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container-high transition-colors font-label-sm text-label-sm">3</button>
                                <button
                                    class="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container-high transition-colors">
                                    <span class="material-symbols-outlined text-[18px]"
                                        data-icon="chevron_right">chevron_right</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
        <footer class="mt-auto p-lg text-center">
            <p class="font-label-sm text-label-sm text-on-surface-variant/40">© 2024 UserCore Admin Enterprise. Todos
                los derechos reservados.</p>
        </footer>
    </main>
</div>
        `;
    },
    mounted() {
        const logout = document.getElementById('logout');
        const addUserForm = document.getElementById('addUserForm');

        getUsers();

        logout.addEventListener('click', () => {
            localStorage.removeItem('user');
            router();
        });

        addUserForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(addUserForm);
            const formValue = Object.fromEntries(formData.entries());

            const { id, ...saveUser } = formValue;

            if (id !== '') {
                const response = await fetch(`${apiUrl}/users/${id}`, {
                    method: 'PUT',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(saveUser)
                });

                const data = await response.json();
                addUserForm.elements.id.value = '';
                addUserForm.reset();
                getUsers();
                return;
            }

            const response = await fetch(`${apiUrl}/users`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(saveUser)
            });

            const data = await response.json();

            addUserForm.reset();
            getUsers();
        });
    }
}

async function getUsers() {

    const response = await fetch(`${apiUrl}/users`);
    const data = await response.json();

    const tableUsers = document.getElementById('table-users');

    tableUsers.innerHTML = '';

    for (let user of data) {
        tableUsers.innerHTML += `
            <tr class="hover:bg-surface-container-low transition-colors group">
                                        <td class="px-lg py-md font-body-sm text-body-sm text-on-surface-variant">
                                            ${user.id}</td>
                                        <td class="px-lg py-md">
                                            ${user.name}
                                        </td>
                                        <td class="px-lg py-md">
                                            ${user.email}
                                        </td>
                                        <td class="px-lg py-md text-right">
                                            <div
                                                class="flex justify-end gap-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button id="edit_${user.id}"
                                                    class="edit-user p-2 rounded-lg hover:bg-surface-container-highest text-primary transition-all active:scale-90"
                                                    title="Editar">
                                                    <span class="material-symbols-outlined text-[20px]"
                                                        data-icon="edit">edit</span>
                                                </button>
                                                <button id="delete_${user.id}"
                                                    class="delete-user p-2 rounded-lg hover:bg-error-container text-error transition-all active:scale-90"
                                                    title="Eliminar">
                                                    <span class="material-symbols-outlined text-[20px]"
                                                        data-icon="delete">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
        `
    }

    const editButtons = document.querySelectorAll('.edit-user');
    editButtons.forEach(button => {
        button.addEventListener('click', loadUser)
    })

    const deleteButtons = document.querySelectorAll('.delete-user');
    deleteButtons.forEach(button => {
        button.addEventListener('click', deleteUser)
    })

}

async function loadUser() {

    const id = this.id.split('_')[1];
    const addUserForm = document.getElementById('addUserForm');

    const response = await fetch(`${apiUrl}/users/${id}`);
    const data = await response.json();

    Object.entries(data).forEach(([key, value]) => {

        const input = addUserForm.elements[key];

        input.value = value;
    })


}

async function deleteUser(){
    const id = this.id.split('_')[1];

    const response = await fetch(`${apiUrl}/users/${id}`,{
        method: 'DELETE'
    });

    const data = await response.json();

    getUsers();
}

export default Admin;