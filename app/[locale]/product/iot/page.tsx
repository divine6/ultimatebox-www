import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Link } from '@/i18n/routing';

export default function UbosPage() {
  const t = useTranslations('Home.Service.UBOS'); // UBOS is inside Service in zh.json

  const businessItems = [0,1,2,3,4,5].map(i => ({
      title: t(`Advantages.Business.items.${i}.title`),
      desc: t(`Advantages.Business.items.${i}.desc`)
  }));

  const techItems = [0,1,2,3,4,5].map(i => ({
      title: t(`Advantages.Technology.items.${i}.title`),
      desc: t(`Advantages.Technology.items.${i}.desc`)
  }));

  const equipItems = [0,1,2,3].map(i => ({
      title: t(`Advantages.Equipment.items.${i}.title`),
      desc: t(`Advantages.Equipment.items.${i}.desc`)
  }));

  const opsItems = [0,1,2,3].map(i => ({
      title: t(`Advantages.Ops.items.${i}.title`),
      desc: t(`Advantages.Ops.items.${i}.desc`)
  }));

  const positionItems = [0,1,2].map(i => ({
      title: t(`Position.items.${i}.title`),
      desc: t(`Position.items.${i}.desc`),
      img: i === 0 
        ? "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_product_position_1.png"
        : i === 1
        ? "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_product_position_2.png"
        : "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_product_position_3.png"
  }));

  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')} // Note: Hero.desc contains <br/> in json, might need parsing if simple string
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_banner.png"
      />
      
      {/* Advantages Tabs Section - Simplified as sequential blocks for now */}
      <Section className="bg-white">
        <Container>
            <div className="text-center mb-16">
                 <h2 className="text-3xl font-bold mb-4">{t('Advantages.title')}</h2>
                 <p className="text-gray-600 max-w-2xl mx-auto">{t('Advantages.desc')}</p>
            </div>
            
            <div className="space-y-24">
                {/* Business */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-brand-700">{t('Advantages.tabs.business')}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {businessItems.map((item, idx) => (
                                <div key={idx}>
                                    <h4 className="font-bold mb-2">{item.title}</h4>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_advantage_introduce_1.png" alt="Business" className="rounded-xl shadow-lg"/>
                    </div>
                </div>
                
                 {/* Technology */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                     <div className="order-last lg:order-first flex justify-center">
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_advantage_introduce_2.png" alt="Technology" className="rounded-xl shadow-lg"/>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-brand-700">{t('Advantages.tabs.technology')}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {techItems.map((item, idx) => (
                                <div key={idx}>
                                    <h4 className="font-bold mb-2">{item.title}</h4>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                 {/* Equipment */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-brand-700">{t('Advantages.tabs.equipment')}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {equipItems.map((item, idx) => (
                                <div key={idx}>
                                    <h4 className="font-bold mb-2">{item.title}</h4>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_advantage_introduce_3.png" alt="Equipment" className="rounded-xl shadow-lg"/>
                    </div>
                </div>

                 {/* Ops */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                     <div className="order-last lg:order-first flex justify-center">
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/product/image_advantage_introduce_4.png" alt="Ops" className="rounded-xl shadow-lg"/>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-brand-700">{t('Advantages.tabs.ops')}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {opsItems.map((item, idx) => (
                                <div key={idx}>
                                    <h4 className="font-bold mb-2">{item.title}</h4>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Container>
      </Section>

      {/* Positioning */}
      <Section className="bg-gray-50">
           <Container>
               <h2 className="text-3xl font-bold mb-12 text-center">{t('Position.title')}</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {positionItems.map((item, idx) => (
                       <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all text-center">
                           <img src={item.img} className="w-16 h-16 mx-auto mb-6" alt=""/>
                           <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                           <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                       </div>
                   ))}
               </div>
           </Container>
      </Section>

      {/* Boundary */}
      <Section className="bg-brand-900 text-white text-center">
          <Container>
              <h2 className="text-3xl font-bold mb-4">{t('Boundary.title')}</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">{t('Boundary.desc')}</p>
              <div className="mt-12 p-4 bg-white/5 rounded-xl border border-white/10">
                   {/* Placeholder for iframe/image of boundary */}
                   <div className="h-64 flex items-center justify-center text-gray-500">
                       [Boundary Diagram Placeholder]
                   </div>
              </div>
          </Container>
      </Section>

      {/* Sales */}
       <Section className="bg-white">
          <Container>
             <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold mb-4">{t('Sales.title')}</h2>
                 <p className="text-gray-600">{t('Sales.desc')}</p>
             </div>
             {/* Pricing Table Mockup */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                 <div className="border border-gray-200 rounded-xl p-8 hover:border-brand-500 transition-colors">
                     <h3 className="font-bold text-xl mb-4">标准版</h3>
                     <div className="text-3xl font-bold text-brand-600 mb-6">¥ 36,800 <span className="text-sm text-gray-400 font-normal">/ 年</span></div>
                     <ul className="text-left space-y-3 text-sm text-gray-600 mb-8">
                         <li>• 设备管理</li>
                         <li>• 在线编辑解析协议</li>
                         <li>• 自定义设备告警规则</li>
                         <li>• 告警推送</li>
                         <li>...</li>
                     </ul>
                 </div>
                 <div className="border border-brand-200 bg-brand-50 rounded-xl p-8 transform scale-105 shadow-lg relative">
                     <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-600 text-white px-4 py-1 rounded-full text-sm font-bold">推荐</div>
                     <h3 className="font-bold text-xl mb-4">企业版</h3>
                     <div className="text-3xl font-bold text-brand-600 mb-6">¥ 500,000 <span className="text-sm text-gray-400 font-normal">/ 年</span></div>
                     <ul className="text-left space-y-3 text-sm text-gray-600 mb-8">
                         <li>• 私有化部署</li>
                         <li>• 运维管理</li>
                         <li>• 项目管理</li>
                         <li>• 设备管理</li>
                         <li>...</li>
                     </ul>
                 </div>
                 <div className="border border-gray-200 rounded-xl p-8 hover:border-brand-500 transition-colors">
                     <h3 className="font-bold text-xl mb-4">合作迭代版</h3>
                     <div className="text-3xl font-bold text-gray-900 mb-6">商务面议</div>
                     <ul className="text-left space-y-3 text-sm text-gray-600 mb-8">
                         <li>• 接口1比1开放</li>
                         <li>• 租户管理</li>
                         <li>• 资费管理</li>
                         <li>• 私有化部署</li>
                         <li>...</li>
                     </ul>
                 </div>
             </div>
             
             <div className="flex justify-center gap-6 mt-16">
                 {/* <button className="px-8 py-3 border border-brand-600 text-brand-600 font-bold rounded hover:bg-brand-50 transition-colors">下载白皮书</button> */}
                 <Link href="/about#contact" className="px-8 py-3 bg-brand-600 text-white font-bold rounded hover:bg-brand-700 transition-colors">
                     咨询购买
                 </Link>
             </div>
          </Container>
       </Section>
    </>
  );
}
