<template></template>
<script setup lang="ts">
import confetti from "canvas-confetti";

/* 纸屑 */
confetti({
  particleCount: 300,
  spread: 1700,
  origin: { y: 0.6 },
});
</script>