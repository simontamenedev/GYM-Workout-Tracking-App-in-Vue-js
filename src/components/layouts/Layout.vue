<script setup>
</script>

<template>
 <header>
    <h1 class="text-gradient">SMOLGRAM</h1>
 </header>
 <main>
    <slot/>
 </main>
 <footer>
    <small>Created by</small>
    <a href="https://github.com/simontamenedev" target="_blank">
        <img alt="pfp" src="https://media.licdn.com/dms/image/v2/D4E03AQEld_yVzf_zrw/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1718695746799?e=1780531200&v=beta&t=7Nd8smgKRIcPRM9WldoijwFLiiXZw9mrkf2YQlR5mqM"/>
        <p>simon</p>
        <i class="fa-brands fa-github"></i>
    </a>
 </footer>
</template>

<style scoped>
    header, footer, main {
        padding: 1rem;
        width: 100%;
        max-width: 600px;
        margin: 0 auto;
    }

    main {
        flex: 1;
    }

    footer {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: center;
        padding: 2rem 0;
        padding-bottom: 3rem;
    }

    footer a {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.3rem;
        padding-right: 0.5rem;
        background: var(--background-muted);
        border-radius: 4rem;
        border: 1px solid transparent;
        transition-duration: 200ms;
        text-decoration: none;
    }

    footer a:hover {
        border-color: var(--color-link);
    }

    footer a img {
        max-width: 30px;
        aspect-ratio: 1 / 1;
        border-radius: 100%;
    }
</style>