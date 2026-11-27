
@echo off
setlocal

set "OUTPUT=D:\SEA_SHELL_HOTEL_ANDAMAN\public\video\Port_plair_Video"

if not exist "%OUTPUT%" mkdir "%OUTPUT%"

echo ==========================================
echo   HIGH QUALITY HOTEL VIDEO CONVERSION
echo ==========================================

ffmpeg -y -i "C:\Users\sugan\AppData\Local\CapCut\Videos\1117.mp4" -map 0:v:0 -map "0:a:0?" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "%OUTPUT%\1117.mp4"

ffmpeg -y -i "C:\Users\sugan\AppData\Local\CapCut\Videos\1117(2).mp4" -map 0:v:0 -map "0:a:0?" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "%OUTPUT%\1117(2).mp4"

ffmpeg -y -i "C:\Users\sugan\AppData\Local\CapCut\Videos\Dinning\Dinning.mp4" -map 0:v:0 -map "0:a:0?" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "%OUTPUT%\Dinning.mp4"

ffmpeg -y -i "C:\Users\sugan\AppData\Local\CapCut\Videos\pool_view\pool_view.mp4" -map 0:v:0 -map "0:a:0?" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "%OUTPUT%\pool_view.mp4"

ffmpeg -y -i "C:\Users\sugan\AppData\Local\CapCut\Videos\VIP\VIP.mp4" -map 0:v:0 -map "0:a:0?" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "%OUTPUT%\VIP.mp4"

echo.
echo ==========================================
echo   HIGH QUALITY CONVERSION COMPLETED
echo ==========================================

pause