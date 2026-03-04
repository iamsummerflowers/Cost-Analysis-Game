    export const formatCurrency = (amount) => {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    const calculateVariance = (actual, expected) => {
      if (expected === 0) return actual === 0 ? 0 : 100;
      return Math.abs(((actual - expected) / expected) * 100);
    };

    const getMaterialById = (id) => {
      for (const category of Object.values(MATERIALS_CATALOG)) {
        const material = category.find(m => m.id === id);
        if (material) return material;
      }
      return null;
    };

    const applyWasteAndRounding = (baseQty, wastePercent, packSize = 1) => {
      const withWaste = baseQty * (1 + wastePercent / 100);
      return Math.ceil(withWaste / packSize) * packSize;
    };

    // ============ STORAGE HELPERS ============
    const saveProgress = (data) => {
      try {
        localStorage.setItem('costEngAcademy_progress', JSON.stringify(data));
      } catch (e) {
        console.error('Failed to save progress:', e);
      }
    };

    const loadProgress = () => {
      try {
        const saved = localStorage.getItem('costEngAcademy_progress');
        return saved ? JSON.parse(saved) : null;
      } catch (e) {
        console.error('Failed to load progress:', e);
        return null;
      }
    };

