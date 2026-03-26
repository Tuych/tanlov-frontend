import { useState, useEffect } from 'react';
import { commonService } from '@/services/commonService';
import toast from 'react-hot-toast';
import { Region, District } from '@/types/common'; //

export const useFilterSidebar = () => {
  const [regionsData, setRegionsData] = useState<Region[]>([]);

  useEffect(() => {
    let isMounted = true;

    const loadRegions = async () => {
      try {
        const data = await commonService.getRegionsDistricts();
        if (isMounted) {
          setRegionsData(data);
        }
      } catch (error) {
        console.error('Hududlarni yuklashda xato:', error);

        if (isMounted) {
          // Xatolik bo'lganda UI qotib qolmasligi uchun bo'sh massiv o'rnatamiz
          setRegionsData([]);

          // Foydalanuvchiga xabar beramiz
          toast.error('Viloyatlarni yuklash imkonsiz. Server bilan xatolik.');
        }
      }
    };

    loadRegions();

    return () => {
      isMounted = false;
    };
  }, []);

  return { regionsData };
};
