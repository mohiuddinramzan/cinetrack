export async function scheduleLocalReminder({id,title,at,body=''}) {
 try {
  const {LocalNotifications}=await import('@capacitor/local-notifications');
  const perm=await LocalNotifications.requestPermissions();
  if(perm.display!=='granted')return {ok:false,reason:'permission'};
  await LocalNotifications.schedule({notifications:[{id:Number(id),title:String(title),body:String(body),schedule:{at:new Date(at)},smallIcon:'ic_stat_icon_config_sample'}]});
  return {ok:true};
 } catch { return {ok:false,reason:'notAvailable'}; }
}
